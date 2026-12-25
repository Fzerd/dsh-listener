/**
 * Voice feature for the "任务布置" (task-interview) client panel.
 *
 * The panel is a plain React component that receives this feature through
 * `createVoiceFeature(React, ctx)` (see CONTRACT.md, section "语音模块").
 * This module owns:
 *
 *  - microphone capture in the browser (getUserMedia + MediaRecorder + WAV
 *    encoding at 16 kHz mono PCM16, translated from the DSH client voice-input
 *    plugin's `audio.ts` so we do not have to depend on the plugin at runtime),
 *  - transcription through the host speech-to-text service
 *    (`ctx.inject(['remote.speech'], ...)`; local SenseVoice provider),
 *  - speech synthesis of assistant replies (`window.speechSynthesis`).
 *
 * Everything is lazy: nothing touches the speech service until the panel
 * actually mounts and subscribes. All observable state lives in one immutable
 * snapshot object; every change is published to `subscribe()` listeners.
 */

/* ------------------------------------------------------------------ */
/* constants                                                           */
/* ------------------------------------------------------------------ */

const TTS_STORAGE_KEY = 'task-brief:tts'
const PREPARE_POLL_INTERVAL_MS = 600
const PREPARE_POLL_MAX_TICKS = 1200
const LEVEL_INTERVAL_MS = 80
const SPEECH_WATCHDOG_MS = 6000
const SPEECH_INJECT_TIMEOUT_MS = 6000
const DEFAULT_MAX_DURATION_SECONDS = 600
const MIN_MAX_DURATION_SECONDS = 5
const MAX_MAX_DURATION_SECONDS = 600
const TRANSCRIPT_CHAR_LIMIT = 8000
// 语音识别走插件自己的 host 路由（sensevoice），不再依赖 dsh speech 插件的准备状态机。
const HOST_ASR_TRANSCRIBE = 'task-interview/api/transcribe'
const HOST_ASR_PREWARM = 'task-interview/api/asr/prewarm'
const HOST_ASR_MAX_WAV_BYTES = 24 * 1024 * 1024
// 回复语音：默认 piper 快速语音（约 1 秒出声）；高质感模式走后端 OmniVoice 异步任务。
const HOST_TTS = 'task-interview/api/tts'
const HOST_TTS_JOB_STATUS = 'task-interview/api/tts/job/status'
const HOST_TTS_JOB_AUDIO = 'task-interview/api/tts/job/audio'
const HOST_TTS_MODE = 'task-interview/api/tts/mode'
const HOST_TTS_VOICE_PREVIEW = 'task-interview/api/tts/voice/preview'
const HOST_TTS_VOICE_PREVIEW_STATUS = 'task-interview/api/tts/voice/preview/status'
const HOST_TTS_VOICE_PREVIEW_AUDIO = 'task-interview/api/tts/voice/preview/audio'
const TTS_JOB_POLL_MS = 700
const TTS_JOB_WAIT_MAX_MS = 240000
const TTS_PREVIEW_POLL_MS = 900
const TTS_PREVIEW_WAIT_MAX_MS = 240000

/** UI-level language presets (CONTRACT.md: language is 'zh' | 'en' | 'auto'). */
const LANGUAGE_VALUES = { zh: 'zh', en: 'en', auto: 'auto' }
const LANGUAGE_PREFERENCE = ['zh', 'en', 'auto']

const TRANSIENT_PREPARATION_PHASES = new Set([
  'unprepared',
  'checking',
  'downloading',
  'loading',
  'waking',
  'cancelling',
])

/* ------------------------------------------------------------------ */
/* tiny utilities                                                      */
/* ------------------------------------------------------------------ */

function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function readStoredValue(key) {
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return null
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStoredValue(key, value) {
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return
    localStorage.setItem(key, value)
  } catch {
    /* storage can be unavailable in private mode; the in-memory state still works */
  }
}

function isAbortError(error) {
  return Boolean(error) && (error.name === 'AbortError' || error.code === 'ABORT_ERR')
}

function waitFor(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

/* ------------------------------------------------------------------ */
/* WAV encoding + base64 (translated from DSH's client voice input)    */
/* ------------------------------------------------------------------ */

const RECORDING_SAMPLE_RATE = 16000

function encodeWave(samples) {
  const bytesPerSample = 2
  const dataLength = samples.length * bytesPerSample
  const view = new DataView(new ArrayBuffer(44 + dataLength))

  const writeAscii = (offset, text) => {
    for (let index = 0; index < text.length; index += 1) view.setUint8(offset + index, text.charCodeAt(index))
  }

  writeAscii(0, 'RIFF')
  view.setUint32(4, 36 + dataLength, true)
  writeAscii(8, 'WAVE')
  writeAscii(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true) // PCM
  view.setUint16(22, 1, true) // mono
  view.setUint32(24, RECORDING_SAMPLE_RATE, true)
  view.setUint32(28, RECORDING_SAMPLE_RATE * bytesPerSample, true) // byte rate
  view.setUint16(32, bytesPerSample, true) // block align
  view.setUint16(34, 8 * bytesPerSample, true) // bits per sample
  writeAscii(36, 'data')
  view.setUint32(40, dataLength, true)

  for (let index = 0; index < samples.length; index += 1) {
    const value = Math.max(-1, Math.min(1, samples[index]))
    view.setInt16(44 + index * bytesPerSample, Math.round(value * (value < 0 ? 32768 : 32767)), true)
  }
  return new Uint8Array(view.buffer)
}

/** Encode bytes as base64 in 8 KiB chunks (btoa on the whole buffer would overflow the stack). */
function audioBase64(bytes) {
  let text = ''
  for (let index = 0; index < bytes.length; index += 8192) {
    text += String.fromCharCode(...bytes.subarray(index, index + 8192))
  }
  return btoa(text)
}

function hostApiUrl(path) {
  return new URL(path, `${location.origin}/`).href
}

/** POST JSON to the plugin's own host route; resolves with the parsed ok payload. */
async function postHostJson(path, payload, signal) {
  const response = await fetch(hostApiUrl(path), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })
  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }
  if (!response.ok || !data || data.ok !== true) {
    const error = new Error((data && data.message) || `语音识别请求失败（HTTP ${response.status}）`)
    if (data && typeof data.code === 'string') error.code = data.code
    throw error
  }
  return data
}

/* ------------------------------------------------------------------ */
/* microphone recording                                                */
/* ------------------------------------------------------------------ */

class RecordingError extends Error {
  constructor(kind) {
    super(kind)
    this.name = 'RecordingError'
    this.kind = kind
  }
}

function abortIfCancelled(signal) {
  if (signal && signal.aborted) throw new RecordingError('cancelled')
}

/**
 * Microphone capture: getUserMedia -> MediaRecorder -> decodeAudioData ->
 * OfflineAudioContext resample -> 16 kHz mono PCM16 WAV.
 *
 * Ported (typed -> plain JS) from
 * `@deepseek-ai/dsh-experimental-client-ui-voice-input/src/client/audio.ts`.
 */
class Recording {
  constructor() {
    this.stream = null
    this.recorder = null
    this.context = null
    this.analyser = null
    this.samples = new Float32Array(256)
    this.chunks = []
    this.lifetime = new AbortController()
    this.releasePromise = null
    this.stopPromise = null
    this.disposed = false
  }

  get mimeType() {
    return this.recorder && typeof this.recorder.mimeType === 'string' ? this.recorder.mimeType : ''
  }

  async preview(onInterrupted) {
    abortIfCancelled(this.lifetime.signal)
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      throw new RecordingError('unavailable')
    }
    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 },
        video: false,
      })
      abortIfCancelled(this.lifetime.signal)
    } catch (error) {
      if (isAbortError(error)) throw new RecordingError('cancelled')
      if (error && (error.name === 'NotAllowedError' || error.name === 'SecurityError')) {
        throw new RecordingError('permission')
      }
      if (error && (error.name === 'NotFoundError' || error.name === 'OverconstrainedError')) {
        throw new RecordingError('deviceMissing')
      }
      throw new RecordingError('unavailable')
    }

    this.stream = stream
    const AudioCtor = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : undefined
    if (!AudioCtor) {
      this.stopTracks()
      throw new RecordingError('unavailable')
    }
    this.context = new AudioCtor()
    this.analyser = this.context.createAnalyser()
    this.analyser.fftSize = 256
    this.context.createMediaStreamSource(stream).connect(this.analyser)

    for (const track of stream.getTracks()) {
      track.addEventListener('ended', () => {
        if (this.disposed || this.releasePromise) return
        if (onInterrupted) onInterrupted()
      })
    }
  }

  async start(onInterrupted) {
    abortIfCancelled(this.lifetime.signal)
    if (typeof MediaRecorder === 'undefined') throw new RecordingError('unavailable')
    await this.preview(onInterrupted)
    abortIfCancelled(this.lifetime.signal)
    const recorder = new MediaRecorder(this.stream)
    this.recorder = recorder
    recorder.ondataavailable = (event) => {
      if (this.lifetime.signal.aborted) return
      if (event.data && event.data.size > 0) this.chunks.push(event.data)
    }
    recorder.onerror = () => {
      if (onInterrupted) onInterrupted()
    }
    try {
      recorder.start()
    } catch (error) {
      if (onInterrupted) onInterrupted()
      throw isAbortError(error) ? new RecordingError('cancelled') : new RecordingError('unavailable')
    }
  }

  /** Current RMS level (0..1) of the live stream, for the waveform. */
  amplitude() {
    if (!this.analyser) return 0
    this.analyser.getFloatTimeDomainData(this.samples)
    let sum = 0
    for (let index = 0; index < this.samples.length; index += 1) sum += this.samples[index] * this.samples[index]
    return Math.min(1, Math.sqrt(sum / this.samples.length))
  }

  /** Stop recording and return a 16 kHz mono PCM16 WAV byte array. */
  async stop(maxDurationSeconds) {
    if (this.stopPromise) return this.stopPromise
    this.stopPromise = this.finishStop(maxDurationSeconds)
    return this.stopPromise
  }

  async finishStop(maxDurationSeconds) {
    const recorder = this.recorder
    const context = this.context
    const stream = this.stream
    if (!recorder || !context || recorder.state !== 'recording') {
      await this.dispose()
      throw new RecordingError('empty')
    }
    try {
      await new Promise((resolve, reject) => {
        recorder.onstop = () => resolve()
        recorder.onerror = () => reject(new RecordingError('empty'))
        try {
          recorder.stop()
        } catch (error) {
          reject(error)
        }
      })
      for (const track of stream.getTracks()) track.stop()
      abortIfCancelled(this.lifetime.signal)

      const blob = new Blob(this.chunks, { type: this.mimeType })
      this.chunks = []
      if (blob.size === 0) throw new RecordingError('empty')
      const decoded = await context.decodeAudioData(await blob.arrayBuffer())
      abortIfCancelled(this.lifetime.signal)
      const seconds = Number.isFinite(maxDurationSeconds) ? maxDurationSeconds : DEFAULT_MAX_DURATION_SECONDS
      const frameCount = Math.max(1, Math.floor(Math.min(decoded.duration, seconds) * RECORDING_SAMPLE_RATE))
      const OfflineCtor = typeof window !== 'undefined' ? window.OfflineAudioContext || window.webkitOfflineAudioContext : undefined
      if (!OfflineCtor) throw new RecordingError('unavailable')
      const resampler = new OfflineCtor(1, frameCount, RECORDING_SAMPLE_RATE)
      const source = resampler.createBufferSource()
      source.buffer = decoded
      source.connect(resampler.destination)
      source.start()
      const resampled = await resampler.startRendering()
      abortIfCancelled(this.lifetime.signal)
      return encodeWave(resampled.getChannelData(0))
    } finally {
      await this.dispose()
    }
  }

  /** Release the microphone, timers and AudioContext. Idempotent. */
  async dispose() {
    if (this.releasePromise) return this.releasePromise
    this.disposed = true
    this.releasePromise = this.release()
    return this.releasePromise
  }

  async release() {
    try {
      this.lifetime.abort(new RecordingError('cancelled'))
      this.analyser = null
      if (this.recorder && this.recorder.state === 'recording') {
        try {
          this.recorder.stop()
        } catch {
          /* already stopped */
        }
      }
      this.recorder = null
      this.stopTracks()
      this.chunks = []
      const context = this.context
      this.context = null
      if (context && context.state !== 'closed') {
        await Promise.resolve(context.close()).catch(() => undefined)
      }
    } finally {
      this.releasePromise = null
    }
  }

  stopTracks() {
    const stream = this.stream
    this.stream = null
    if (!stream) return
    for (const track of stream.getTracks()) {
      try {
        track.stop()
      } catch {
        /* already gone */
      }
    }
  }
}

/** Map a recording failure to user-facing Chinese text ('' means "no error to show"). */
function captureErrorMessage(error) {
  if (!error) return '录音失败，请重试'
  if (isAbortError(error)) return ''
  if (error instanceof RecordingError) {
    switch (error.kind) {
      case 'permission':
        return '麦克风权限被拒绝'
      case 'unavailable':
        return '当前浏览器不支持录音'
      case 'deviceMissing':
        return '未找到可用的麦克风设备'
      case 'empty':
        return '没有录到声音，请重试'
      case 'interrupted':
        return '录音被中断，请重试'
      case 'cancelled':
        return ''
      default:
        return '录音失败，请重试'
    }
  }
  const message = error && error.message ? String(error.message) : String(error)
  return message ? `录音失败：${message}` : '录音失败，请重试'
}

/* ------------------------------------------------------------------ */
/* browser TTS helpers                                                 */
/* ------------------------------------------------------------------ */

function getSynthesis() {
  if (typeof window === 'undefined') return null
  const synthesis = window.speechSynthesis
  if (!synthesis || typeof synthesis.speak !== 'function') return null
  return synthesis
}

function getUtteranceCtor() {
  if (typeof window === 'undefined') return null
  const Ctor = window.SpeechSynthesisUtterance
  return typeof Ctor === 'function' ? Ctor : null
}

function pickChineseVoice() {
  const synthesis = getSynthesis()
  if (!synthesis || typeof synthesis.getVoices !== 'function') return null
  let voices = []
  try {
    voices = synthesis.getVoices() || []
  } catch {
    return null
  }
  const chinese = []
  for (const voice of voices) {
    if (voice && typeof voice.lang === 'string' && /^zh/i.test(voice.lang)) chinese.push(voice)
  }
  if (chinese.length === 0) return null
  for (const voice of chinese) {
    if (/^zh[-_]CN/i.test(voice.lang)) return voice
  }
  return chinese[0]
}

/** Strip markdown noise so the assistant's reply sounds natural when spoken. */
function prepareSpeechText(text) {
  if (typeof text !== 'string') return ''
  let value = text
  value = value.replace(/```[\s\S]*?```/g, ' 代码略。 ')
  value = value.replace(/`([^`]*)`/g, '$1')
  value = value.replace(/^#{1,6}\s+/gm, '')
  value = value.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
  value = value.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  value = value.replace(/https?:\/\/\S+/g, '链接')
  value = value.replace(/[ \t]+/g, ' ')
  value = value.replace(/\n{2,}/g, '。\n').replace(/\n/g, '，')
  value = value.trim()
  return value.length > 6000 ? value.slice(0, 6000) : value
}

/** Keep spoken lines short: a real conversation never reads a whole paragraph aloud. */
function shortenForSpeech(text) {
  const compact = String(text ?? '').replace(/\s+/g, ' ').trim()
  if (compact.length <= 48) return compact
  const match = /^[\s\S]*?[。！？!?]/.exec(compact)
  const sentence = (match === null ? compact : match[0]).trim()
  return sentence.length <= 70 ? sentence : `${sentence.slice(0, 56)}…`
}

/* ------------------------------------------------------------------ */
/* speech service helpers                                              */
/* ------------------------------------------------------------------ */

/** Extract only the fields the contract exposes to the UI. */
function shapePreparation(preparation) {
  if (!preparation || typeof preparation !== 'object') return null
  const phase = typeof preparation.phase === 'string' ? preparation.phase : 'unprepared'
  const shaped = { phase }
  if (typeof preparation.resource === 'string' && preparation.resource) shaped.resource = preparation.resource
  if (Number.isFinite(preparation.completedBytes) || Number.isFinite(preparation.totalBytes)) {
    shaped.completedBytes = Number.isFinite(preparation.completedBytes) ? preparation.completedBytes : 0
    shaped.totalBytes = Number.isFinite(preparation.totalBytes) ? preparation.totalBytes : 0
  }
  // Raw host messages for failed preparations are English; the snapshot exposes a
  // readable Chinese reason instead (see preparationFailureMessage).
  return shaped
}

function downloadReasonText(reason) {
  switch (reason) {
    case 'network':
      return '网络连接失败'
    case 'dns':
      return '域名解析失败，请检查网络或代理设置'
    case 'timeout':
      return '下载超时'
    case 'certificate':
      return 'TLS 证书校验失败'
    case 'http':
      return '下载源返回 HTTP 错误'
    case 'integrity':
      return '模型文件校验失败，请重试'
    case 'storage':
      return '磁盘空间不足或无法写入模型目录'
    default:
      return '下载源暂时不可用'
  }
}

function preparationFailureMessage(preparation) {
  if (!preparation || typeof preparation !== 'object') return '语音模型准备失败，请重试'
  const download = preparation.download
  if (download && typeof download === 'object') {
    const reason = typeof download.reason === 'string' ? download.reason : ''
    const detail = download.status ? `（HTTP ${download.status}）` : ''
    return `语音模型下载失败：${downloadReasonText(reason)}${detail}。请检查网络后点击重试。`
  }
  const message = typeof preparation.message === 'string' ? preparation.message.trim() : ''
  if (message && /prepare the local speech provider/i.test(message)) {
    return '语音模型尚未加载，请点击「准备语音」后重试。'
  }
  if (message && /unsupported|not support/i.test(message)) {
    return '当前 DSH 语音服务不支持此操作，请升级语音插件。'
  }
  return message ? `语音准备失败：${message}` : '语音模型准备失败，请重试'
}

function transcribeFailureMessage(error) {
  if (!error) return '语音识别失败，请重试'
  if (isAbortError(error)) return ''
  const code = error.code
  const reason = error.details && typeof error.details.reason === 'string' ? error.details.reason : ''
  const message = typeof error.message === 'string' ? error.message : String(error)
  if (code === 'speech/invalid-audio' || (error.details && error.details.reason === 'encoding-or-size')) {
    return '录音数据无效或过大，请缩短录音后重试'
  }
  if (/prepare the local speech provider/i.test(message)) {
    return '语音模型尚未准备好，请先点击「准备语音」再录音'
  }
  if (code === 'speech/transcription-failed') {
    const detail = reason || message
    if (/queue is full/i.test(detail)) return '语音识别队列已满，请稍候重试'
    if (/timeout|timed out/i.test(detail)) return '语音识别超时，请缩短录音后重试'
    if (/cancelled|aborted|interrupt/i.test(detail)) return ''
    return `语音识别失败：${detail}`
  }
  return message ? `语音识别失败：${message}` : '语音识别失败，请重试'
}

/* ------------------------------------------------------------------ */
/* feature factory                                                     */
/* ------------------------------------------------------------------ */

/**
 * @param {typeof import('react')} React unused (kept for the plugin contract signature)
 * @param {any} ctx DSH client cordis context
 */
export function createVoiceFeature(React, ctx) {
  void React

  /* ---------- environment ---------- */

  const synthesis = getSynthesis()
  const mediaDevicesSupported = Boolean(
    typeof navigator !== 'undefined' && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function',
  )
  const recorderSupported = typeof MediaRecorder !== 'undefined'
  const recordingSupported = mediaDevicesSupported && recorderSupported
  const ttsSupported = Boolean((typeof fetch === 'function' && typeof location !== 'undefined') || (synthesis && getUtteranceCtor()))

  const canInject = Boolean(ctx && typeof ctx.inject === 'function')
  const hasRemoteService = (() => {
    if (!ctx || typeof ctx.get !== 'function') return false
    try {
      const remote = ctx.get('remote')
      return Boolean(remote && typeof remote === 'object')
    } catch {
      return false
    }
  })()

  // 自带识别路由可用即可录音（DSH speech 服务仅作为兜底，不再是前置条件）。
  const hostAsr = recordingSupported && typeof fetch === 'function' && typeof location !== 'undefined'

  async function prewarmHostAsr() {
    if (!hostAsr) return false
    setSnapshot({ readiness: 'checking', error: null })
    try {
      const data = await postHostJson(HOST_ASR_PREWARM, {})
      if (data.ready === true) {
        setSnapshot({ readiness: 'ready', error: null })
        return true
      }
      const message = typeof data.error === 'string' && data.error.length > 0
        ? data.error
        : '本地语音识别未就绪，可以直接打字；配置语音模型后可点麦克风重试'
      setSnapshot({ readiness: 'error', error: message })
      return false
    } catch (error) {
      if (isDisposed()) return false
      const message = error instanceof Error && error.message ? error.message : '语音识别服务连接失败，请直接打字'
      setSnapshot({ readiness: 'error', error: message })
      return false
    }
  }

  const storedTts = readStoredValue(TTS_STORAGE_KEY)
  const initialTtsEnabled = ttsSupported && storedTts !== '0'

  /* ---------- snapshot + store ---------- */

  let snapshot = freezeSnapshot({
    supported: recordingSupported,
    readiness: recordingSupported ? (hostAsr ? 'checking' : 'ready') : 'unavailable',
    preparation: null,
    listening: false,
    transcribing: false,
    interimText: '',
    level: 0,
    recordingElapsedMs: 0,
    maxRecordingMs: 0,
    autoStopped: false,
    lastRecordingMs: 0,
    transcribingElapsedMs: 0,
    error: recordingSupported ? null : '当前浏览器不支持录音，请直接输入文字',
    language: 'zh',
    languages: ['zh', 'en', 'auto'],
    ttsSupported,
    ttsEnabled: initialTtsEnabled,
    speaking: false,
    ttsSynthesizing: false,
    ttsProvider: '',
    ttsReplyMode: 'none',
    ttsFastAvailable: false,
    ttsHqAvailable: false,
    ttsVoices: [],
    ttsVoiceId: '',
    ttsPreviewStatus: {},
    ttsPreviewingId: '',
    ttsPreviewText: '',
  })

  function freezeSnapshot(next) {
    return Object.freeze(next)
  }

  function setSnapshot(partial) {
    let changed = false
    let next = null
    for (const key of Object.keys(partial)) {
      if (!Object.is(snapshot[key], partial[key])) {
        if (!changed) {
          changed = true
          next = { ...snapshot }
        }
        next[key] = partial[key]
      }
    }
    if (!changed) return false
    snapshot = freezeSnapshot(next)
    emit()
    return true
  }

  const listeners = new Set()

  function getSnapshot() {
    ensure()
    return snapshot
  }

  function subscribe(listener) {
    if (typeof listener !== 'function') return () => undefined
    listeners.add(listener)
    ensure()
    return () => {
      listeners.delete(listener)
    }
  }

  function emit() {
    for (const listener of Array.from(listeners)) {
      try {
        listener()
      } catch (error) {
        console.error('[task-interview] voice listener failed:', error)
      }
    }
  }

  /* ---------- lifecycle / timers ---------- */

  let state = {
    disposed: false,
    ensureStarted: false,

    speechApi: null,
    catalog: null,
    catalogPending: null,
    preparePromise: null,
    prepareRequested: false,
    preparePollTimer: null,
    preparePollTicks: 0,
    speechWireTimer: null,
    recording: null,
    recordingStartedAt: 0,
    stopPromise: null,
    levelTimer: null,
    autoStopTimer: null,
    transcribeAbort: null,
    transcribeTimer: null,
    transcribeStartedAt: 0,
    transcriptHandler: null,
    speechWatchdog: null,
    currentUtterance: null,
    currentAudio: null,
    ttsSynthAbort: null,
    previewAbort: null,
    previewAudio: null,
  }

  function isDisposed() {
    return state.disposed
  }

  function clearTimer(name) {
    const timer = state[name]
    if (timer) {
      clearTimeout(timer)
      clearInterval(timer)
      state[name] = null
    }
  }

  /* ---------- speech service wiring ---------- */

  function ensure() {
    if (state.disposed || state.ensureStarted) return
    state.ensureStarted = true
    if (typeof fetch === 'function' && typeof location !== 'undefined') {
      // 音色列表随面板加载；失败不阻塞录音/朗读，语音合成时服务端会回退默认音色。
      void refreshVoices().catch(() => {})
    }
    if (hostAsr) {
      // 自带识别：进入面板即可用，立即预热模型（约 3 秒），不阻塞 UI。
      setSnapshot({ readiness: 'checking', preparation: null, error: null })
      void prewarmHostAsr()
      return
    }
    if (!canInject) {
      setSnapshot({ readiness: 'unavailable', error: '当前 DSH 未加载语音服务，请直接输入文字' })
      return
    }
    // Fast path: the service is already mounted when the panel first mounts.
    const direct = readDirectSpeechApi()
    if (direct) {
      attachSpeechApi(direct)
      return
    }
    probeSpeechService()
  }

  /** `remote.speech` surfaced by the client runtime, if it is already mounted. */
  function readDirectSpeechApi() {
    if (!ctx) return null
    const scopes = []
    try {
      scopes.push(ctx)
    } catch {
      /* ignore */
    }
    try {
      if (ctx.root) scopes.push(ctx.root)
    } catch {
      /* ignore */
    }
    for (const scope of scopes) {
      const api = extractSpeechApi(scope)
      if (api) return api
    }
    return null
  }

  /** Try every documented way of reaching `remote.speech` on a cordis scope. */
  function extractSpeechApi(scope) {
    if (!scope) return null
    const candidates = []
    try {
      if (typeof scope.get === 'function') candidates.push(scope.get('remote.speech'))
    } catch {
      /* ignore */
    }
    try {
      const remote = typeof scope.get === 'function' ? scope.get('remote') : null
      if (remote && remote.speech) candidates.push(remote.speech)
    } catch {
      /* ignore */
    }
    try {
      if (scope.remote && scope.remote.speech) candidates.push(scope.remote.speech)
    } catch {
      /* ignore */
    }
    for (const api of candidates) {
      if (!api || typeof api.catalog !== 'function') continue
      return api
    }
    return null
  }

  function clearSpeechWireTimer() {
    if (state.speechWireTimer) {
      clearTimeout(state.speechWireTimer)
      state.speechWireTimer = null
    }
  }

  function attachSpeechApi(api) {
    if (!api || state.speechApi || isDisposed()) return
    state.speechApi = api
    clearSpeechWireTimer()
    setSnapshot({ readiness: 'checking' })
    void loadInitialCatalog()
  }

  /**
   * Watch for the optional speech service. `ctx.inject` callbacks fire when their
   * dependency becomes available (possibly after the page has loaded), so the
   * panel keeps rendering with the mic disabled until then.
   */
  function probeSpeechService() {
    const onScope = (bound) => {
      if (state.speechApi || isDisposed()) return
      const api = extractSpeechApi(bound)
      if (api) attachSpeechApi(api)
    }
    state.speechWireTimer = setTimeout(() => {
      state.speechWireTimer = null
      if (!state.speechApi) {
        setSnapshot({
          readiness: 'unavailable',
          error: 'DSH 语音输入插件未启用，录音不可用（可直接输入文字）',
        })
      }
    }, SPEECH_INJECT_TIMEOUT_MS)
    try {
      // The documented dependency name (CONTRACT.md background notes), ...
      ctx.inject(['remote.speech'], onScope)
    } catch (error) {
      console.warn('[task-interview] speech injection (remote.speech) failed:', error)
    }
    try {
      // ... plus the bare remote service as a fallback in case namespace
      // dependency names are not resolvable on this DSH build.
      ctx.inject(['remote'], onScope)
    } catch (error) {
      console.warn('[task-interview] speech injection (remote) failed:', error)
    }
  }

  async function loadInitialCatalog() {
    try {
      await loadCatalogWithRetries(2)
    } catch (error) {
      console.warn('[task-interview] initial speech catalog failed:', error)
      setSnapshot({
        readiness: 'unavailable',
        error: '语音服务暂不可用，请确认 DSH 语音输入插件已启用后重试',
      })
    }
  }

  /** Read the catalog once (deduplicated). Never throws. */
  async function readCatalog() {
    if (state.catalogPending) return state.catalogPending
    const speech = state.speechApi
    if (!speech || typeof speech.catalog !== 'function') {
      return { ok: false, error: new Error('speech service unavailable') }
    }
    const pending = (async () => {
      try {
        const result = await speech.catalog()
        if (!result || result.ok !== true) return { ok: false, error: (result && result.error) || new Error('catalog failed') }
        const catalog = result.value
        if (catalog && typeof catalog === 'object') state.catalog = catalog
        return { ok: true, value: catalog }
      } catch (error) {
        return { ok: false, error }
      } finally {
        state.catalogPending = null
      }
    })()
    state.catalogPending = pending
    return pending
  }

  async function loadCatalogWithRetries(attempts) {
    let lastError = null
    for (let attempt = 0; attempt < Math.max(1, attempts); attempt += 1) {
      if (isDisposed() || !state.speechApi) return null
      if (attempt > 0) await waitFor(400 * attempt)
      const result = await readCatalog()
      if (result.ok) return applyCatalog(result.value)
      lastError = result.error
    }
    applyCatalogFailure(lastError)
    return null
  }

  function applyCatalogFailure(error) {
    const message = error && error.message ? String(error.message) : ''
    if (/does not support|not implemented|unknown method/i.test(message)) {
      setSnapshot({
        readiness: 'unavailable',
        error: '当前 DSH 语音服务版本过旧，不支持本地转写，请升级语音插件（可直接输入文字）',
      })
      return
    }
    setSnapshot({
      readiness: 'unavailable',
      error: '语音服务暂不可用，请确认 DSH 语音输入插件已启用后重试',
    })
  }

  function pickProvider(catalog) {
    if (!catalog || !Array.isArray(catalog.providers)) return null
    const providers = catalog.providers.filter((provider) => provider && typeof provider.id === 'string')
    if (providers.length === 0) return null
    const selectedId = catalog.selection && typeof catalog.selection.providerId === 'string' ? catalog.selection.providerId : ''
    if (selectedId) {
      const selected = providers.find((provider) => provider.id === selectedId)
      if (selected) return selected
    }
    const local = providers.find((provider) => provider.location === 'host-local' || /sensevoice/i.test(provider.id))
    return local || providers[0]
  }

  function readinessFromPreparation(preparation) {
    const phase = preparation && typeof preparation.phase === 'string' ? preparation.phase : 'unprepared'
    switch (phase) {
      case 'ready':
      case 'standby':
      case 'waking':
        return 'ready'
      case 'failed':
        return 'error'
      case 'downloading':
      case 'loading':
      case 'checking':
      case 'cancelling':
        return 'preparing'
      case 'cancelled':
      case 'unprepared':
      default:
        return 'needs-setup'
    }
  }

  function resolveLanguages(provider) {
    const declared = provider && Array.isArray(provider.languages) ? provider.languages : []
    const available = new Set(declared.filter((value) => typeof value === 'string'))
    const filtered = LANGUAGE_PREFERENCE.filter((value) => available.has(value))
    if (filtered.length > 0) return filtered
    return ['zh', 'en', 'auto']
  }

  function applyCatalog(catalog) {
    if (isDisposed()) return null
    const provider = pickProvider(catalog)
    if (!provider) {
      setSnapshot({
        readiness: 'unavailable',
        preparation: null,
        error: '当前 DSH 没有可用的本地语音识别服务，请确认语音输入插件已安装启用',
      })
      return catalog
    }
    const preparation = provider.preparation
    let readiness = readinessFromPreparation(preparation)
    // While prepare() is running the catalog may briefly still report "unprepared"
    // (the download starts asynchronously); keep showing the preparing UI.
    if (state.prepareRequested && readiness === 'needs-setup') readiness = 'preparing'
    const languages = resolveLanguages(provider)
    const selection = catalog.selection && typeof catalog.selection === 'object' ? catalog.selection : {}
    let language = snapshot.language
    const selectedLanguage = typeof selection.language === 'string' ? selection.language : ''
    if (selection.providerId === provider.id && Object.prototype.hasOwnProperty.call(LANGUAGE_VALUES, selectedLanguage)) {
      language = selectedLanguage
    }
    if (!languages.includes(language)) language = languages.includes('zh') ? 'zh' : languages[0]

    if (readiness === 'ready' || readiness === 'error' || readiness === 'needs-setup') stopPreparationPolling()

    setSnapshot({
      readiness,
      preparation: shapePreparation(preparation),
      language,
      languages,
      error: readiness === 'error' ? preparationFailureMessage(preparation) : null,
    })
    return catalog
  }

  function applyPreparation(preparation) {
    if (!preparation || typeof preparation !== 'object') return
    const readiness = readinessFromPreparation(preparation)
    if (readiness === 'ready' || readiness === 'error' || readiness === 'needs-setup') stopPreparationPolling()
    setSnapshot({
      readiness,
      preparation: shapePreparation(preparation),
      error: readiness === 'error' ? preparationFailureMessage(preparation) : null,
    })
  }

  function stopPreparationPolling() {
    clearTimer('preparePollTimer')
    state.preparePollTicks = 0
  }

  function startPreparationPolling() {
    if (state.preparePollTimer) return
    state.preparePollTicks = 0
    state.preparePollTimer = setInterval(async () => {
      if (isDisposed()) {
        stopPreparationPolling()
        return
      }
      state.preparePollTicks += 1
      if (state.preparePollTicks > PREPARE_POLL_MAX_TICKS) {
        stopPreparationPolling()
        setSnapshot({ readiness: 'error', error: '语音模型准备超时，请重试' })
        return
      }
      const result = await readCatalog()
      if (!result.ok || isDisposed()) return
      applyCatalog(result.value)
      const provider = pickProvider(state.catalog)
      const preparation = provider && provider.preparation
      const phase = preparation && typeof preparation.phase === 'string' ? preparation.phase : 'unprepared'
      const readiness = readinessFromPreparation(preparation)
      if (readiness === 'ready' || readiness === 'error') {
        stopPreparationPolling()
        return
      }
      if (readiness === 'preparing' && TRANSIENT_PREPARATION_PHASES.has(phase) && phase !== 'downloading') {
        // e.g. the host is still "checking"; the download phase is published by
        // applyCatalog above, nothing else to enrich here.
        setSnapshot({ preparation: shapePreparation(preparation) })
      }
    }, PREPARE_POLL_INTERVAL_MS)
  }

  function getProviderId() {
    const provider = pickProvider(state.catalog)
    return provider ? provider.id : null
  }

  async function prepare() {
    if (hostAsr) {
      return prewarmHostAsr()
    }
    if (state.preparePromise) return state.preparePromise
    state.preparePromise = (async () => {
      try {
        if (!state.speechApi) {
          ensure()
          const deadline = Date.now() + SPEECH_INJECT_TIMEOUT_MS
          while (!state.speechApi && Date.now() < deadline && !isDisposed()) await waitFor(100)
        }
        if (!state.speechApi) {
          setSnapshot({ readiness: 'unavailable', error: '语音服务不可用，请确认 DSH 语音输入插件已启用' })
          return false
        }
        state.prepareRequested = true
        setSnapshot({ readiness: 'preparing', error: null, preparation: snapshot.preparation || { phase: 'checking' } })
        const catalog = await loadCatalogWithRetries(2)
        const provider = pickProvider(catalog || state.catalog)
        if (!provider) {
          setSnapshot({ readiness: 'unavailable', error: '没有可用的本地语音识别服务' })
          return false
        }
        const preparation = provider.preparation || { phase: 'unprepared' }
        const readiness = readinessFromPreparation(preparation)
        if (readiness === 'ready') {
          setSnapshot({ readiness: 'ready', preparation: shapePreparation(preparation), error: null })
          return true
        }
        const speech = state.speechApi
        if (!speech || typeof speech.prepare !== 'function') {
          setSnapshot({ readiness: 'unavailable', error: '当前 DSH 语音服务不支持模型准备' })
          return false
        }
        setSnapshot({ preparation: shapePreparation(preparation) })
        startPreparationPolling()
        let result = null
        try {
          result = await speech.prepare(provider.id)
        } catch (error) {
          result = { ok: false, error }
        }
        if (result && result.ok === true) {
          const value = result.value
          if (value && typeof value === 'object' && typeof value.phase === 'string') applyPreparation(value)
          // A little follow-up read picks up the selection/languages; polling keeps
          // running while the model is still downloading/loading.
          if (!isDisposed() && state.speechApi) void readCatalog()
          return true
        }
        const error = result && result.error
        if (isAbortError(error)) {
          setSnapshot({ readiness: 'needs-setup', error: null })
          return false
        }
        // A rejected remote prepare only carries an English diagnostic; re-read the
        // catalog so the snapshot can expose the Chinese download-failure reason.
        const refreshed = await readCatalog()
        if (refreshed.ok) applyCatalog(refreshed.value)
        if (snapshot.readiness !== 'error') {
          setSnapshot({ readiness: 'error', error: '语音模型准备失败，请检查网络后点击重试' })
        }
        return false
      } finally {
        state.prepareRequested = false
      }
    })()
    try {
      return await state.preparePromise
    } finally {
      state.preparePromise = null
    }
  }

  async function setLanguage(language) {
    if (!Object.prototype.hasOwnProperty.call(LANGUAGE_VALUES, language)) return snapshot.language
    const current = snapshot.language
    if (language === current) return current
    setSnapshot({ language, error: null })
    const speech = state.speechApi
    if (!speech) return language
    const providerId = getProviderId()
    const patch = { language: LANGUAGE_VALUES[language] }
    if (providerId) patch.providerId = providerId
    // The speech Remote persists the preference through the Host settings service;
    // `configure` is the API declared by @deepseek-ai/dsh-experimental-api-speech-to-text.
    try {
      if (typeof speech.configure === 'function') {
        const result = await speech.configure(patch)
        if (result && result.ok === false) throw (result.error || new Error('configure failed'))
      } else if (typeof speech.setSelection === 'function') {
        const result = await speech.setSelection(patch)
        if (result && result.ok === false) throw (result.error || new Error('setSelection failed'))
      }
    } catch (error) {
      console.warn('[task-interview] speech language configuration failed:', error)
      if (!isDisposed() && state.speechApi) {
        setSnapshot({ language: current, error: '切换识别语言失败，请重试' })
      }
      return current
    }
    if (!isDisposed() && state.speechApi) void readCatalog()
    return language
  }

  /* ---------- microphone flow ---------- */

  function getMaxDurationSeconds() {
    // 使用插件自带的本地识别时，录音上限完全由本插件决定（10 分钟）；
    // 不再受 dsh speech 目录里的 maxDurationSeconds（通常 120 秒）影响。
    if (hostAsr) return DEFAULT_MAX_DURATION_SECONDS
    const configured = state.catalog && Number(state.catalog.maxDurationSeconds)
    if (!Number.isFinite(configured) || configured <= 0) return DEFAULT_MAX_DURATION_SECONDS
    return clampNumber(configured, MIN_MAX_DURATION_SECONDS, MAX_MAX_DURATION_SECONDS)
  }

  function startTranscribeClock() {
    stopTranscribeClock()
    const startedAt = Date.now()
    state.transcribeStartedAt = startedAt
    setSnapshot({ transcribingElapsedMs: 0 })
    const tick = () => {
      if (state.transcribeStartedAt !== startedAt || isDisposed()) {
        state.transcribeTimer = null
        return
      }
      setSnapshot({ transcribingElapsedMs: Date.now() - startedAt })
      state.transcribeTimer = setTimeout(tick, 250)
    }
    state.transcribeTimer = setTimeout(tick, 250)
  }

  function stopTranscribeClock() {
    clearTimer('transcribeTimer')
    state.transcribeStartedAt = 0
  }

  function startLevelLoop(recording) {
    stopLevelLoop()
    let smoothed = 0
    const tick = () => {
      if (state.recording !== recording || isDisposed()) {
        state.levelTimer = null
        return
      }
      const raw = safeAmplitude(recording)
      if (raw > smoothed) smoothed = smoothed * 0.35 + raw * 0.65
      else smoothed = smoothed * 0.72 + raw * 0.28
      const displayed = clampNumber(Math.sqrt(Math.max(0, smoothed)) * 2.4, 0, 1)
      const elapsed = state.recordingStartedAt > 0 ? Math.min(snapshot.maxRecordingMs || 0, Date.now() - state.recordingStartedAt) : 0
      setSnapshot({ level: Math.round(displayed * 100) / 100, recordingElapsedMs: elapsed })
      state.levelTimer = setTimeout(tick, LEVEL_INTERVAL_MS)
    }
    state.levelTimer = setTimeout(tick, LEVEL_INTERVAL_MS)
  }

  function safeAmplitude(recording) {
    try {
      return recording.amplitude()
    } catch {
      return 0
    }
  }

  function stopLevelLoop() {
    clearTimer('levelTimer')
    if (snapshot.level !== 0) setSnapshot({ level: 0 })
  }

  function handleRecordingInterruption(recording) {
    if (state.recording !== recording) return
    state.recording = null
    stopLevelLoop()
    clearTimer('autoStopTimer')
    try {
      void recording.dispose()
    } catch {
      /* the stream is already gone */
    }
    state.recordingStartedAt = 0
    if (snapshot.listening) {
      setSnapshot({ listening: false, level: 0, recordingElapsedMs: 0, error: '麦克风被拔出或录音中断，请重试' })
    }
  }

  async function startListening() {
    if (isDisposed()) return false
    if (!recordingSupported) {
      setSnapshot({ error: '当前浏览器不支持录音，请直接输入文字' })
      return false
    }
    if (state.recording || snapshot.listening) return true
    if (snapshot.transcribing) return false
    if (snapshot.readiness === 'needs-setup') {
      void prepare()
      return false
    }
    if (snapshot.readiness === 'preparing') return false
    if (snapshot.readiness === 'checking') {
      setSnapshot({ error: '语音服务正在连接，请稍候' })
      return false
    }
    if (snapshot.readiness !== 'ready') {
      setSnapshot({ error: '语音服务不可用，请直接输入文字' })
      return false
    }
    const recording = new Recording()
    try {
      await recording.start(() => handleRecordingInterruption(recording))
    } catch (error) {
      try {
        await recording.dispose()
      } catch {
        /* ignore */
      }
      const message = captureErrorMessage(error)
      setSnapshot({
        listening: false,
        level: 0,
        // keep readiness 'ready' so a denied permission can be retried immediately
        readiness: 'ready',
        error: message || null,
      })
      return false
    }
    if (isDisposed()) {
      try {
        await recording.dispose()
      } catch {
        /* ignore */
      }
      return false
    }
    state.recording = recording
    state.stopPromise = null
    state.recordingStartedAt = Date.now()
    const maxRecordingMs = getMaxDurationSeconds() * 1000
    setSnapshot({
      listening: true,
      transcribing: false,
      interimText: '',
      error: null,
      level: 0,
      readiness: 'ready',
      recordingElapsedMs: 0,
      maxRecordingMs,
      autoStopped: false,
      lastRecordingMs: 0,
      transcribingElapsedMs: 0,
    })
    startLevelLoop(recording)
    state.autoStopTimer = setTimeout(() => {
      state.autoStopTimer = null
      if (state.recording !== recording) return
      // 到达最长录音时长：自动结束并转写发送，同时给用户一个明确提示。
      setSnapshot({ recordingElapsedMs: maxRecordingMs, autoStopped: true })
      void finishListening()
    }, maxRecordingMs)
    return true
  }

  async function finishListening() {
    if (state.stopPromise) return state.stopPromise
    const recording = state.recording
    if (!recording) return ''
    state.recording = null
    stopLevelLoop()
    clearTimer('autoStopTimer')
    const maxSeconds = getMaxDurationSeconds()
    state.stopPromise = (async () => {
      let bytes = null
      let failure = null
      try {
        bytes = await recording.stop(maxSeconds)
      } catch (error) {
        failure = error
      } finally {
        try {
          await recording.dispose()
        } catch {
          /* ignore */
        }
      }
      if (isDisposed()) return ''
      const recordedMs = state.recordingStartedAt > 0 ? Date.now() - state.recordingStartedAt : 0
      state.recordingStartedAt = 0
      setSnapshot({ listening: false, level: 0, recordingElapsedMs: 0, lastRecordingMs: recordedMs })
      if (!bytes || bytes.length <= 44) {
        const message = failure instanceof RecordingError && failure.kind === 'empty' ? '没有录到声音，请重试' : captureErrorMessage(failure)
        setSnapshot({ transcribing: false, error: message || '录音失败，请重试' })
        return ''
      }
      return transcribeAudio(bytes)
    })()
    try {
      return await state.stopPromise
    } finally {
      state.stopPromise = null
    }
  }

  function stopListening() {
    return finishListening()
  }

  async function cancelListening() {
    clearTimer('autoStopTimer')
    const recording = state.recording
    state.recording = null
    state.recordingStartedAt = 0
    stopLevelLoop()
    setSnapshot({ listening: false, level: 0, recordingElapsedMs: 0 })
    if (state.transcribeAbort) {
      const abort = state.transcribeAbort
      state.transcribeAbort = null
      try {
        abort.abort()
      } catch {
        /* ignore */
      }
    }
    if (snapshot.transcribing) setSnapshot({ transcribing: false, transcribingElapsedMs: 0 })
    if (recording) {
      try {
        await recording.dispose()
      } catch {
        /* ignore */
      }
    }
    return true
  }

  async function transcribeAudio(bytes) {
    if (hostAsr) {
      // 自带识别可用时绝不静默丢弃：超过上限也给出明确提示，而不是悄悄回落到不可用的 DSH speech。
      if (bytes.length > HOST_ASR_MAX_WAV_BYTES) {
        const mb = Math.round((bytes.length / 1024 / 1024) * 10) / 10
        setSnapshot({
          transcribing: false,
          error: `这段录音太长了（约 ${mb}MB，超过单次上限 ${Math.round(HOST_ASR_MAX_WAV_BYTES / 1024 / 1024)}MB），请分几段说或缩短录音`,
        })
        return ''
      }
      return transcribeViaHost(bytes)
    }
    return transcribeViaDsh(bytes)
  }

  /** Plugin-owned recognition route (SenseVoice worker process in the host). */
  async function transcribeViaHost(bytes) {
    setSnapshot({ transcribing: true, interimText: '', error: null })
    startTranscribeClock()
    const controller = new AbortController()
    state.transcribeAbort = controller
    try {
      const data = await postHostJson(
        HOST_ASR_TRANSCRIBE,
        { audioBase64: audioBase64(bytes), language: snapshot.language || 'auto' },
        controller.signal,
      )
      if (isDisposed()) return ''
      const text = typeof data.text === 'string' ? data.text.trim().slice(0, TRANSCRIPT_CHAR_LIMIT) : ''
      setSnapshot({ transcribing: false, error: null })
      if (text) emitTranscript(text)
      return text
    } catch (error) {
      if (isDisposed()) return ''
      if (controller.signal.aborted) {
        setSnapshot({ transcribing: false })
        return ''
      }
      const message = error instanceof Error && error.message ? error.message : '语音识别失败，请重试'
      setSnapshot({ transcribing: false, error: message })
      return ''
    } finally {
      stopTranscribeClock()
      setSnapshot({ transcribingElapsedMs: 0 })
      if (state.transcribeAbort === controller) state.transcribeAbort = null
    }
  }

  async function transcribeViaDsh(bytes) {
    const speech = state.speechApi
    if (!speech || typeof speech.transcribe !== 'function') {
      setSnapshot({ transcribing: false, error: '语音识别暂时不可用，请直接输入文字' })
      return ''
    }
    const maxAudioBytes = Number(state.catalog && state.catalog.maxAudioBytes)
    if (Number.isFinite(maxAudioBytes) && maxAudioBytes > 0 && bytes.length > maxAudioBytes) {
      setSnapshot({ transcribing: false, error: '录音数据过大，请缩短录音后重试' })
      return ''
    }
    setSnapshot({ transcribing: true, interimText: '', error: null })
    startTranscribeClock()
    const provider = pickProvider(state.catalog)
    const request = { audioBase64: audioBase64(bytes) }
    if (provider) request.providerId = provider.id
    const language = snapshot.language
    if (language) request.language = LANGUAGE_VALUES[language] || 'auto'
    const controller = new AbortController()
    state.transcribeAbort = controller
    let result = null
    try {
      result = await speech.transcribe(request, controller.signal)
    } catch (error) {
      result = { ok: false, error }
    } finally {
      stopTranscribeClock()
      setSnapshot({ transcribingElapsedMs: 0 })
      if (state.transcribeAbort === controller) state.transcribeAbort = null
    }
    if (isDisposed()) return ''
    if (controller.signal.aborted) {
      setSnapshot({ transcribing: false })
      return ''
    }
    if (!result || result.ok !== true) {
      const message = transcribeFailureMessage(result && result.error)
      setSnapshot({ transcribing: false, error: message || null })
      // A "not prepared yet" failure means the worker went back to standby; refresh
      // so the panel can offer the 准备语音 entry again.
      if (message) void readCatalog()
      return ''
    }
    const value = result.value && typeof result.value === 'object' ? result.value : {}
    const text = typeof value.text === 'string' ? value.text.trim().slice(0, TRANSCRIPT_CHAR_LIMIT) : ''
    setSnapshot({ transcribing: false, error: null })
    if (text) emitTranscript(text)
    return text
  }

  function emitTranscript(text) {
    const handler = state.transcriptHandler
    if (!handler) return
    try {
      handler(text, { source: 'voice' })
    } catch (error) {
      console.error('[task-interview] transcript handler failed:', error)
    }
  }

  function setTranscriptHandler(handler) {
    state.transcriptHandler = typeof handler === 'function' ? handler : null
  }

  /* ---------- TTS ---------- */

  function clearSpeechWatchdog() {
    if (state.speechWatchdog) {
      clearTimeout(state.speechWatchdog)
      state.speechWatchdog = null
    }
  }

  function stopHostAudio() {
    const audio = state.currentAudio
    state.currentAudio = null
    if (!audio) return
    try {
      audio.pause()
      audio.src = ''
    } catch {
      /* ignore */
    }
  }

  function cancelSpeechSilently() {
    state.currentUtterance = null
    cancelPendingSpeech()
    stopHostAudio()
    clearSpeechWatchdog()
    const synth = getSynthesis()
    if (!synth) return
    try {
      synth.cancel()
    } catch {
      /* ignore */
    }
  }

  function cancelPendingSpeech() {
    const abort = state.ttsSynthAbort
    state.ttsSynthAbort = null
    if (abort) {
      try {
        abort.abort()
      } catch {
        /* ignore */
      }
    }
  }

  function stopSpeaking() {
    const wasSpeaking = snapshot.speaking || snapshot.ttsSynthesizing
    cancelSpeechSilently()
    if (wasSpeaking) setSnapshot({ speaking: false, ttsSynthesizing: false })
  }

  function toggleTts() {
    if (!ttsSupported) return snapshot.ttsEnabled
    const next = !snapshot.ttsEnabled
    writeStoredValue(TTS_STORAGE_KEY, next ? '1' : '0')
    if (!next) stopSpeaking()
    setSnapshot({ ttsEnabled: next })
    return next
  }

  function hostUrl(path) {
    return new URL(path, `${location.origin}/`).href
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  /** Wait for an OmniVoice reply job to finish, then fetch its wav as a blob URL. */
  async function waitHostSpeechJob(jobId, signal) {
    const startedAt = Date.now()
    if (!isDisposed()) setSnapshot({ ttsSynthesizing: true })
    try {
      while (Date.now() - startedAt < TTS_JOB_WAIT_MAX_MS) {
        if (signal && signal.aborted) return null
        let status = null
        try {
          status = await postHostJson(HOST_TTS_JOB_STATUS, { jobId }, signal)
        } catch (error) {
          if (signal && signal.aborted) return null
          const code = error && error.code
          if (code === 'tts-job-not-found') return null
        }
        if (status && status.status === 'done') {
          try {
            const response = await fetch(hostUrl(HOST_TTS_JOB_AUDIO), {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ jobId }),
              signal,
            })
            if (!response.ok) return null
            const blob = await response.blob()
            if (!blob || blob.size < 1000) return null
            return URL.createObjectURL(blob)
          } catch {
            return null
          }
        }
        if (status && (status.status === 'error' || status.status === 'cancelled')) return null
        await sleep(TTS_JOB_POLL_MS)
      }
      return null
    } finally {
      if (!isDisposed()) setSnapshot({ ttsSynthesizing: false })
    }
  }

  /**
   * Host-side local TTS: fast mode answers with wav directly; hq mode answers
   * 202 + jobId and is polled until the CPU synthesis completes.
   * Returns { url, provider } or null.
   */
  async function fetchHostSpeech(text, signal) {
    if (typeof fetch !== 'function' || typeof location === 'undefined') return null
    try {
      const payload = { text }
      if (typeof snapshot.ttsVoiceId === 'string' && snapshot.ttsVoiceId.length > 0) payload.voiceId = snapshot.ttsVoiceId
      const response = await fetch(hostUrl(HOST_TTS), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal,
      })
      if (response.status === 202) {
        let data = null
        try {
          data = await response.json()
        } catch {
          data = null
        }
        const jobId = data && typeof data.jobId === 'string' ? data.jobId : ''
        if (!jobId) return null
        const url = await waitHostSpeechJob(jobId, signal)
        if (!url) return null
        return { url, provider: 'omnivoice' }
      }
      if (!response.ok) return null
      const blob = await response.blob()
      if (!blob || blob.size < 1000) return null
      return { url: URL.createObjectURL(blob), provider: response.headers.get('X-TTS-Provider') || 'piper' }
    } catch {
      return null
    }
  }

  async function speakViaHost(content) {
    cancelPendingSpeech()
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    state.ttsSynthAbort = controller
    const result = await fetchHostSpeech(content, controller ? controller.signal : undefined)
    if (state.ttsSynthAbort === controller) state.ttsSynthAbort = null
    const aborted = Boolean(controller && controller.signal.aborted)
    if (!result || !result.url) return false
    const url = result.url
    if (aborted) {
      try {
        URL.revokeObjectURL(url)
      } catch {
        /* ignore */
      }
      return false
    }
    stopHostAudio()
    const audio = new Audio(url)
    state.currentAudio = audio
    const cleanup = () => {
      if (state.currentAudio === audio) {
        state.currentAudio = null
        if (!isDisposed()) setSnapshot({ speaking: false, ttsSynthesizing: false })
      }
      try {
        URL.revokeObjectURL(url)
      } catch {
        /* ignore */
      }
    }
    audio.onended = cleanup
    audio.onerror = cleanup
    try {
      await audio.play()
    } catch {
      cleanup()
      return false
    }
    if (!isDisposed()) setSnapshot({ speaking: true, ttsSynthesizing: false, ttsProvider: result.provider })
    return true
  }

  function speakViaBrowser(content) {
    const synth = getSynthesis()
    const UtteranceCtor = getUtteranceCtor()
    if (!synth || !UtteranceCtor) return false
    cancelSpeechSilently()
    const utterance = new UtteranceCtor(content)
    utterance.lang = 'zh-CN'
    utterance.rate = 1.02
    utterance.pitch = 1
    const voice = pickChineseVoice()
    if (voice) utterance.voice = voice
    state.currentUtterance = utterance
    utterance.onstart = () => {
      if (state.currentUtterance !== utterance) return
      clearSpeechWatchdog()
      setSnapshot({ speaking: true })
    }
    const finish = (failure) => {
      if (state.currentUtterance !== utterance) return
      state.currentUtterance = null
      clearSpeechWatchdog()
      setSnapshot({ speaking: false })
      if (failure && failure !== 'interrupted' && failure !== 'canceled') {
        console.warn('[task-interview] speech synthesis failed:', failure)
      }
    }
    utterance.onend = () => finish(null)
    utterance.onerror = (event) => finish(event && event.error ? String(event.error) : 'error')
    try {
      if (typeof synth.resume === 'function') synth.resume()
      synth.speak(utterance)
    } catch (error) {
      state.currentUtterance = null
      console.warn('[task-interview] speech synthesis failed:', error)
      return false
    }
    // Some browsers never fire onstart (e.g. no Chinese voice installed); reset
    // `speaking` so the UI does not get stuck in the "stop speaking" state.
    state.speechWatchdog = setTimeout(() => {
      state.speechWatchdog = null
      if (state.currentUtterance !== utterance) return
      if (snapshot.speaking) return
      cancelSpeechSilently()
      setSnapshot({ speaking: false })
    }, SPEECH_WATCHDOG_MS)
    return true
  }

  /**
   * Speak one short line. Prefer the host's local neural TTS (fast, natural);
   * fall back to the browser voice when the host speech stack is unavailable.
   * Callers pass dialog lines, never full documents — see shortenForSpeech.
   */
  async function speak(text) {
    if (!snapshot.ttsEnabled) return false
    const content = shortenForSpeech(prepareSpeechText(text))
    if (!content) return false
    // 新的一句开始前，先停掉正在播放/合成中的上一句（连续回复不叠音）。
    cancelSpeechSilently()
    if (!isDisposed()) setSnapshot({ speaking: false, ttsSynthesizing: false })
    if (typeof fetch === 'function' && typeof location !== 'undefined') {
      const played = await speakViaHost(content)
      if (played) return true
    }
    return speakViaBrowser(content)
  }

  /* ---------- AI reply voices ---------- */

  function stopPreviewAudio() {
    const audio = state.previewAudio
    state.previewAudio = null
    if (!audio) return
    try {
      audio.pause()
      audio.src = ''
    } catch {
      /* ignore */
    }
  }

  function setPreviewStatus(voiceId, status) {
    if (isDisposed()) return
    const next = { ...(snapshot.ttsPreviewStatus || {}) }
    if (!status || status === 'idle') delete next[voiceId]
    else next[voiceId] = status
    setSnapshot({ ttsPreviewStatus: next })
  }

  function stopPreview() {
    const abort = state.previewAbort
    state.previewAbort = null
    if (abort) {
      try {
        abort.abort()
      } catch {
        /* ignore */
      }
    }
    stopPreviewAudio()
    if (!isDisposed()) setSnapshot({ ttsPreviewingId: '' })
  }

  async function playPreviewAudio(voiceId, signal) {
    const response = await fetch(hostUrl(HOST_TTS_VOICE_PREVIEW_AUDIO), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ voiceId }),
      signal,
    })
    if (!response.ok) return false
    const blob = await response.blob()
    if (!blob || blob.size < 1000) return false
    const url = URL.createObjectURL(blob)
    if (signal && signal.aborted) {
      try {
        URL.revokeObjectURL(url)
      } catch {
        /* ignore */
      }
      return false
    }
    stopHostAudio()
    stopPreviewAudio()
    const audio = new Audio(url)
    state.previewAudio = audio
    const cleanup = () => {
      if (state.previewAudio === audio) state.previewAudio = null
      try {
        URL.revokeObjectURL(url)
      } catch {
        /* ignore */
      }
    }
    audio.onended = cleanup
    audio.onerror = cleanup
    try {
      await audio.play()
    } catch {
      cleanup()
      return false
    }
    return true
  }

  /**
   * 试听一个音色：调用后端确保试听样本存在（首次会后台生成），然后播放。
   * Resolves with { ok: true } | { ok: false, cancelled?: true, error?: string }.
   */
  async function previewVoice(voiceId) {
    if (!voiceId || typeof fetch !== 'function' || typeof location === 'undefined') {
      return { ok: false, error: '试听功能不可用' }
    }
    stopPreview()
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    state.previewAbort = controller
    const signal = controller ? controller.signal : undefined
    if (!isDisposed()) setSnapshot({ ttsPreviewingId: voiceId })
    setPreviewStatus(voiceId, 'pending')
    try {
      let data = null
      try {
        data = await postHostJson(HOST_TTS_VOICE_PREVIEW, { voiceId }, signal)
      } catch (error) {
        if (signal && signal.aborted) return { ok: false, cancelled: true }
        return { ok: false, error: error instanceof Error ? error.message : '试听生成失败' }
      }
      const startedAt = Date.now()
      while (true) {
        if (signal && signal.aborted) return { ok: false, cancelled: true }
        if (data && data.status === 'ready') break
        if (data && data.status === 'error') {
          return { ok: false, error: (data && data.error) || '试听生成失败' }
        }
        if (data && data.status === 'cancelled') {
          setPreviewStatus(voiceId, 'error')
          return { ok: false, error: '试听任务被新的请求取消，请再点一次试听' }
        }
        if (Date.now() - startedAt > TTS_PREVIEW_WAIT_MAX_MS) {
          setPreviewStatus(voiceId, 'error')
          return { ok: false, error: '试听生成超时，请稍后再试' }
        }
        setPreviewStatus(voiceId, 'running')
        await sleep(TTS_PREVIEW_POLL_MS)
        if (signal && signal.aborted) return { ok: false, cancelled: true }
        try {
          data = await postHostJson(HOST_TTS_VOICE_PREVIEW_STATUS, { voiceId }, signal)
        } catch (error) {
          if (signal && signal.aborted) return { ok: false, cancelled: true }
          return { ok: false, error: error instanceof Error ? error.message : '试听状态查询失败' }
        }
      }
      setPreviewStatus(voiceId, 'ready')
      const played = await playPreviewAudio(voiceId, signal)
      if (signal && signal.aborted) return { ok: false, cancelled: true }
      if (!played) {
        setPreviewStatus(voiceId, 'error')
        return { ok: false, error: '试听音频播放失败' }
      }
      return { ok: true }
    } catch (error) {
      if (signal && signal.aborted) return { ok: false, cancelled: true }
      setPreviewStatus(voiceId, 'error')
      return { ok: false, error: error instanceof Error ? error.message : '试听失败' }
    } finally {
      if (state.previewAbort === controller) state.previewAbort = null
      if (!isDisposed()) setSnapshot({ ttsPreviewingId: '' })
    }
  }

  async function setTtsReplyMode(mode) {
    const data = await postHostJson(HOST_TTS_MODE, { mode })
    applyVoicePayload(data)
    return data
  }

  function enableTts() {
    if (!ttsSupported || snapshot.ttsEnabled) return snapshot.ttsEnabled
    writeStoredValue(TTS_STORAGE_KEY, '1')
    setSnapshot({ ttsEnabled: true })
    return true
  }

  function applyVoicePayload(data) {
    if (!data || typeof data !== 'object') return
    const next = {}
    if (typeof data.provider === 'string') next.ttsProvider = data.provider
    if (typeof data.replyMode === 'string') next.ttsReplyMode = data.replyMode
    if (typeof data.fastAvailable === 'boolean') next.ttsFastAvailable = data.fastAvailable
    if (typeof data.hqAvailable === 'boolean') next.ttsHqAvailable = data.hqAvailable
    if (typeof data.previewText === 'string') next.ttsPreviewText = data.previewText
    if (typeof data.selectedVoiceId === 'string') next.ttsVoiceId = data.selectedVoiceId
    if (Array.isArray(data.voices)) {
      next.ttsVoices = data.voices
      const status = { ...(snapshot.ttsPreviewStatus || {}) }
      for (const voice of data.voices) {
        if (!voice || typeof voice.id !== 'string') continue
        if (voice.previewReady === true || voice.previewStatus === 'ready') status[voice.id] = 'ready'
        else if (voice.previewStatus === 'pending' || voice.previewStatus === 'running') status[voice.id] = voice.previewStatus
        else if (voice.previewStatus === 'error') status[voice.id] = 'error'
        else delete status[voice.id]
      }
      next.ttsPreviewStatus = status
    }
    if (Object.keys(next).length > 0 && !isDisposed()) setSnapshot(next)
  }

  async function refreshVoices() {
    if (typeof fetch !== 'function' || typeof location === 'undefined') return null
    const data = await postHostJson('task-interview/api/tts/voices', {})
    applyVoicePayload(data)
    return data
  }

  async function setTtsVoice(voiceId) {
    const data = await postHostJson('task-interview/api/tts/voice/select', { voiceId })
    applyVoicePayload(data)
    return data
  }

  async function saveTtsVoice(payload) {
    const data = await postHostJson('task-interview/api/tts/voice/save', payload)
    applyVoicePayload(data)
    return data
  }

  async function deleteTtsVoice(voiceId) {
    const data = await postHostJson('task-interview/api/tts/voice/delete', { voiceId })
    applyVoicePayload(data)
    return data
  }

  /* ---------- page lifecycle ---------- */

  function handlePageHide() {
    clearTimer('autoStopTimer')
    clearTimer('levelTimer')
    clearTimer('preparePollTimer')
    clearTimer('transcribeTimer')
    state.transcribeStartedAt = 0
    clearSpeechWatchdog()
    cancelSpeechSilently()
    stopPreview()
    const recording = state.recording
    state.recording = null
    if (recording) {
      try {
        void recording.dispose()
      } catch {
        /* ignore */
      }
    }
    if (state.transcribeAbort) {
      const abort = state.transcribeAbort
      state.transcribeAbort = null
      try {
        abort.abort()
      } catch {
        /* ignore */
      }
    }
    // The page is going away (or entering bfcache): never leave the UI showing
    // a live microphone / playback that is no longer running.
    setSnapshot({ listening: false, level: 0, transcribing: false, transcribingElapsedMs: 0, speaking: false, ttsSynthesizing: false, ttsPreviewingId: '' })
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', handlePageHide)
  }
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'hidden') return
      cancelSpeechSilently()
      if (!isDisposed()) setSnapshot({ speaking: false })
    })
  }

  /* ---------- actions ---------- */

  const actions = Object.freeze({
    prepare,
    startListening,
    stopListening,
    cancelListening,
    setLanguage,
    setTranscriptHandler,
    ackAutoStop() {
      if (snapshot.autoStopped) setSnapshot({ autoStopped: false })
    },
    clearError() {
      if (snapshot.error) setSnapshot({ error: null })
    },
    speak,
    stopSpeaking,
    toggleTts,
    enableTts,
    setTtsReplyMode,
    previewVoice,
    stopPreview,
    refreshVoices,
    setTtsVoice,
    saveTtsVoice,
    deleteTtsVoice,
  })

  return {
    getSnapshot,
    subscribe,
    actions,
  }
}
