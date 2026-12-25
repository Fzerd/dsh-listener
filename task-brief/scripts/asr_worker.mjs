/**
 * Local ASR worker for the 任务布置 (task interview) plugin.
 *
 * Runs SenseVoice + Silero VAD in its own Node process so a long recording can
 * never block the plugin host's event loop (and so the interview chat / health
 * checks stay responsive while a 5–10 minute voice message is being transcribed).
 *
 * Wire protocol: JSON lines on stdin/stdout.
 *   startup:  {"type":"ready","ok":true,"loadMs":1234,"threads":4}
 *   request:  {"id":"asr-1","action":"transcribe","wavBase64":"...","language":"auto"}
 *   response: {"type":"result","id":"asr-1","ok":true,"text":"...","ms":1234,"audioSeconds":12.3,"segments":3}
 *             {"type":"result","id":"asr-1","ok":false,"code":"asr-empty-audio","error":"..."}
 *
 * Environment (set by engine.js):
 *   TASK_INTERVIEW_DSH_ROOT       dsh installation root (resolves sherpa-onnx-node)
 *   TASK_INTERVIEW_ASR_MODEL      SenseVoice ONNX model path
 *   TASK_INTERVIEW_ASR_TOKENS     tokens.txt path
 *   TASK_INTERVIEW_ASR_VAD        silero_vad.onnx path
 *   TASK_INTERVIEW_ASR_THREADS    CPU threads for the recognizer / VAD (default 4)
 */
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

const DSH_ROOT = process.env.TASK_INTERVIEW_DSH_ROOT || ''
const MODEL = process.env.TASK_INTERVIEW_ASR_MODEL || ''
const TOKENS = process.env.TASK_INTERVIEW_ASR_TOKENS || ''
const VAD_MODEL = process.env.TASK_INTERVIEW_ASR_VAD || ''
const THREADS = (() => {
  const value = Number(process.env.TASK_INTERVIEW_ASR_THREADS)
  return Number.isFinite(value) && value > 0 ? Math.min(8, Math.round(value)) : 4
})()

const ASR_LANGUAGES = ['auto', 'zh', 'en', 'yue', 'ja', 'ko']
const SAMPLE_RATE = 16000
// Silero VAD segmentation. Long recordings are cut at ~30 s pauses so every
// SenseVoice decode stays short: measured RTF drops from ~0.37 (whole file) to
// ~0.11 (VAD segments) on this CPU.
const SEGMENT_SECONDS = 30
const VAD_WINDOW = 512
const ONSET_PADDING_SECONDS = 0.3
const VAD_BUFFER_SECONDS = 42

function write(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`)
}

function fail(code, error) {
  return Object.assign(new Error(error), { code })
}

/** Join CJK characters without the spaces SenseVoice inserts, keep words in Latin runs. */
function normalizeTranscript(text) {
  return String(text ?? '')
    .replace(/\s+/g, ' ')
    .replace(/([\u3000-\u303f\u3400-\u9fff\uff00-\uffef])\s+(?=[\u3000-\u303f\u3400-\u9fff\uff00-\uffef])/g, '$1')
    .trim()
}

/** Linear resampler used only when a recording arrives at a non-16 kHz rate. */
function resampleLinear(input, fromRate, toRate) {
  const ratio = toRate / fromRate
  const length = Math.max(1, Math.round(input.length * ratio))
  const output = new Float32Array(length)
  for (let i = 0; i < length; i += 1) {
    const position = i / ratio
    const left = Math.floor(position)
    const right = Math.min(input.length - 1, left + 1)
    const weight = position - left
    output[i] = input[left] * (1 - weight) + input[right] * weight
  }
  return output
}

/** Parse a PCM16 WAV recording into 16 kHz float samples (chunk-walking, not fixed 44B header). */
function wavToSamples(audio) {
  if (audio.byteLength < 48) throw fail('asr-invalid-audio', '录音数据无效')
  const view = new DataView(audio.buffer, audio.byteOffset, audio.byteLength)
  const tag = (offset) => String.fromCharCode(view.getUint8(offset), view.getUint8(offset + 1), view.getUint8(offset + 2), view.getUint8(offset + 3))
  if (tag(0) !== 'RIFF' || tag(8) !== 'WAVE') throw fail('asr-invalid-audio', '录音不是 WAV 格式')
  let offset = 12
  let format = null
  let dataOffset = -1
  let dataLength = 0
  while (offset + 8 <= view.byteLength) {
    const id = tag(offset)
    const size = view.getUint32(offset + 4, true)
    const body = offset + 8
    if (id === 'fmt ') {
      format = {
        code: view.getUint16(body, true),
        channels: view.getUint16(body + 2, true),
        sampleRate: view.getUint32(body + 4, true),
        bits: view.getUint16(body + 14, true),
      }
    } else if (id === 'data') {
      dataOffset = body
      dataLength = Math.min(size, view.byteLength - body)
      break
    }
    offset = body + size + (size % 2)
  }
  if (!format || dataOffset < 0 || dataLength <= 0) throw fail('asr-invalid-audio', '录音数据缺少音频块')
  if (format.code !== 1 || format.bits !== 16 || (format.channels !== 1 && format.channels !== 2)) {
    throw fail('asr-invalid-audio', `录音格式需为 16bit PCM（收到 ${format.sampleRate}Hz/${format.channels}ch/${format.bits}bit）`)
  }
  const count = Math.floor(dataLength / 2)
  const frames = Math.floor(count / format.channels)
  let samples = new Float32Array(frames)
  if (format.channels === 1) {
    for (let i = 0; i < frames; i += 1) samples[i] = view.getInt16(dataOffset + i * 2, true) / 32768
  } else {
    for (let i = 0; i < frames; i += 1) {
      const left = view.getInt16(dataOffset + i * 4, true)
      const right = view.getInt16(dataOffset + i * 4 + 2, true)
      samples[i] = (left + right) / 65536
    }
  }
  const seconds = frames / format.sampleRate
  if (format.sampleRate !== SAMPLE_RATE) samples = resampleLinear(samples, format.sampleRate, SAMPLE_RATE)
  return { samples, seconds }
}

function loadRuntime() {
  for (const [path, label] of [[MODEL, 'SenseVoice 模型'], [TOKENS, '词表'], [VAD_MODEL, 'VAD 模型']]) {
    if (!path || !existsSync(path)) throw fail('asr-model-missing', `缺少本地语音识别模型：${label}`)
  }
  if (!DSH_ROOT || !existsSync(join(DSH_ROOT, 'package.json'))) throw fail('asr-runtime-missing', '未找到随 DSH 附带的 sherpa-onnx-node')
  let sherpa
  try {
    const require = createRequire(join(DSH_ROOT, 'package.json'))
    sherpa = require('sherpa-onnx-node')
  } catch (error) {
    throw fail('asr-runtime-missing', `无法加载 sherpa-onnx-node：${error instanceof Error ? error.message : String(error)}`)
  }
  const started = performance.now()
  const recognizerConfig = {
    featConfig: { sampleRate: SAMPLE_RATE, featureDim: 80 },
    modelConfig: {
      senseVoice: { model: MODEL, language: 'auto', useInverseTextNormalization: 1 },
      tokens: TOKENS,
      numThreads: THREADS,
      provider: 'cpu',
      debug: 0,
    },
  }
  const recognizer = new sherpa.OfflineRecognizer(recognizerConfig)
  const detector = new sherpa.Vad(
    {
      sileroVad: {
        model: VAD_MODEL,
        threshold: 0.5,
        minSilenceDuration: 0.5,
        minSpeechDuration: 0.25,
        maxSpeechDuration: SEGMENT_SECONDS,
        windowSize: VAD_WINDOW,
      },
      sampleRate: SAMPLE_RATE,
      numThreads: THREADS,
      provider: 'cpu',
      debug: 0,
    },
    VAD_BUFFER_SECONDS,
  )
  return { sherpa, recognizer, recognizerConfig, detector, loadMs: Math.round(performance.now() - started) }
}

let runtime = null

function decodeWhole(runtimeRef, samples, language) {
  const { recognizer, recognizerConfig } = runtimeRef
  recognizerConfig.modelConfig.senseVoice.language = language
  try {
    recognizer.setConfig?.(recognizerConfig)
  } catch {
    /* the constructor language stays auto when the runtime has no setConfig */
  }
  const stream = recognizer.createStream()
  stream.acceptWaveform({ sampleRate: SAMPLE_RATE, samples })
  recognizer.decode(stream)
  return String(recognizer.getResult(stream)?.text ?? '').trim()
}

function decodeSegmented(runtimeRef, samples, language) {
  const { recognizer, recognizerConfig, detector } = runtimeRef
  recognizerConfig.modelConfig.senseVoice.language = language
  try {
    recognizer.setConfig?.(recognizerConfig)
  } catch {
    /* the constructor language stays auto when the runtime has no setConfig */
  }
  detector.reset()
  const texts = []
  let segments = 0
  let isFirstSegment = true
  const onsetPadding = Math.round(ONSET_PADDING_SECONDS * SAMPLE_RATE)
  const drain = () => {
    while (!detector.isEmpty()) {
      const segment = detector.front(false)
      let speech = segment.samples
      if (isFirstSegment) {
        isFirstSegment = false
        const from = Math.max(0, segment.start - onsetPadding)
        if (from < segment.start) {
          const restored = new Float32Array(segment.start - from + speech.length)
          restored.set(samples.subarray(from, segment.start))
          restored.set(speech, segment.start - from)
          speech = restored
        }
      }
      const stream = recognizer.createStream()
      stream.acceptWaveform({ sampleRate: SAMPLE_RATE, samples: speech })
      recognizer.decode(stream)
      const text = String(recognizer.getResult(stream)?.text ?? '').trim()
      if (text) texts.push(text)
      segments += 1
      detector.pop()
    }
  }
  for (let offset = 0; offset < samples.length; offset += VAD_WINDOW) {
    detector.acceptWaveform(samples.subarray(offset, offset + VAD_WINDOW))
    drain()
  }
  detector.flush()
  drain()
  return { text: texts.join(' '), segments }
}

function transcribe(request) {
  const started = performance.now()
  if (runtime === null) throw fail('asr-unavailable', '语音识别模型尚未加载')
  const encoded = typeof request.wavBase64 === 'string' ? request.wavBase64 : ''
  if (encoded.length === 0) throw fail('asr-empty', '没有收到录音数据')
  const audio = Buffer.from(encoded, 'base64')
  if (audio.byteLength === 0) throw fail('asr-empty', '没有收到录音数据')
  const { samples, seconds } = wavToSamples(audio)
  if (samples.length === 0) throw fail('asr-empty-audio', '录音里没有可识别的声音')
  const language = ASR_LANGUAGES.includes(request.language) ? request.language : 'auto'
  const durationSeconds = samples.length / SAMPLE_RATE
  let raw = ''
  let segments = 0
  if (durationSeconds >= 2.5) {
    const segmented = decodeSegmented(runtime, samples, language)
    raw = segmented.text
    segments = segmented.segments
  }
  // Short clips and recordings where VAD found no speech: decode the whole file
  // as a fallback so quiet / brief answers are never silently dropped.
  if (raw.trim().length === 0) {
    raw = decodeWhole(runtime, samples, language)
    segments = Math.max(segments, raw.trim().length > 0 ? 1 : 0)
  }
  const text = normalizeTranscript(raw)
  if (text.length === 0) throw fail('asr-empty-audio', '没有识别到说话内容，请靠近麦克风再说一次')
  return {
    text,
    ms: Math.round(performance.now() - started),
    audioSeconds: Math.round(seconds * 100) / 100,
    segments,
  }
}

async function handleLine(line) {
  let request
  try {
    request = JSON.parse(line)
  } catch {
    return
  }
  if (!request || typeof request !== 'object') return
  const id = request.id
  if (request.action !== 'transcribe') {
    write({ type: 'result', id, ok: false, code: 'asr-bad-request', error: '未知的语音识别请求' })
    return
  }
  try {
    const result = transcribe(request)
    write({ type: 'result', id, ok: true, ...result })
  } catch (error) {
    write({
      type: 'result',
      id,
      ok: false,
      code: (error && error.code) || 'asr-failed',
      error: error instanceof Error ? error.message : String(error),
    })
  }
}

function main() {
  try {
    runtime = loadRuntime()
  } catch (error) {
    write({ type: 'ready', ok: false, code: (error && error.code) || 'asr-unavailable', error: error instanceof Error ? error.message : String(error) })
    process.exitCode = 1
    return
  }
  write({ type: 'ready', ok: true, loadMs: runtime.loadMs, threads: THREADS })
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity })
  // Requests are serialized: the recognizer / VAD pair is stateful.
  let queue = Promise.resolve()
  rl.on('line', (line) => {
    const trimmed = line.trim()
    if (trimmed.length === 0) return
    queue = queue.then(() => handleLine(trimmed)).catch(() => undefined)
  })
  rl.on('close', () => {
    queue.finally(() => process.exit(0))
  })
}

main()
