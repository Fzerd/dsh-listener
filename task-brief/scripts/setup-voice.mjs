#!/usr/bin/env node
/**
 * Optional local voice setup: download the SenseVoice ASR model and the Piper
 * fast-reply model into the paths the plugin uses by default.
 *
 * Voice is optional — typing always works. Nothing is downloaded automatically;
 * run this script explicitly:
 *
 *   node scripts/setup-voice.mjs            # ASR + Piper fast reply
 *   node scripts/setup-voice.mjs --asr      # speech recognition only
 *   node scripts/setup-voice.mjs --tts      # Piper fast reply only
 *
 * Set TASK_INTERVIEW_DATA_DIR to override where the Piper model is stored.
 * Set TASK_INTERVIEW_ASR_MODEL / _TOKENS / _VAD to override ASR model paths
 * (existing files are reused).
 */
import { createHash } from 'node:crypto'
import { createWriteStream, existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'

const DATA_ROOT = join(homedir(), '.dsh', 'task-interview')
const ASR_DIR = join(homedir(), '.dsh', 'speech-to-text', 'sensevoice', 'models')
const ASR_FILES = [
  {
    label: 'SenseVoice model',
    url: 'https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/resolve/2365baeacb507f821a0c8120fcee3d484dba7a07/model.int8.onnx',
    path: process.env.TASK_INTERVIEW_ASR_MODEL || join(ASR_DIR, 'sensevoice-onnx', 'model.int8.onnx'),
    sha256: 'c71f0ce00bec95b07744e116345e33d8cbbe08cef896382cf907bf4b51a2cd51',
  },
  {
    label: 'SenseVoice tokens',
    url: 'https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/resolve/2365baeacb507f821a0c8120fcee3d484dba7a07/tokens.txt',
    path: process.env.TASK_INTERVIEW_ASR_TOKENS || join(ASR_DIR, 'sensevoice-onnx', 'tokens.txt'),
    sha256: 'f449eb28dc567533d7fa59be34e2abca8784f771850c78a47fb731a31429a1dc',
  },
  {
    label: 'Silero VAD',
    url: 'https://huggingface.co/csukuangfj/vad/resolve/fba88cd2e921609e7675c3aaf51e0b9b295da4bc/silero_vad.onnx',
    path: process.env.TASK_INTERVIEW_ASR_VAD || join(ASR_DIR, 'silero', 'silero_vad.onnx'),
    sha256: 'a35ebf52fd3ce5f1469b2a36158dba761bc47b973ea3382b3186ca15b1f5af28',
  },
]
const TTS_DIR = join(DATA_ROOT, 'tts-model')
const TTS_FILES = [
  {
    label: 'Piper fast-reply model',
    url: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/medium/zh_CN-huayan-medium.onnx',
    path: process.env.TASK_INTERVIEW_TTS_MODEL || join(TTS_DIR, 'zh_CN-huayan-medium.onnx'),
  },
  {
    label: 'Piper fast-reply config',
    url: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/medium/zh_CN-huayan-medium.onnx.json',
    path: process.env.TASK_INTERVIEW_TTS_CONFIG || join(TTS_DIR, 'zh_CN-huayan-medium.onnx.json'),
  },
]

const args = new Set(process.argv.slice(2))
const KNOWN_ARGS = new Set(['--asr', '--tts', '--all', '--help', '-h'])
const unknown = [...args].filter(arg => !KNOWN_ARGS.has(arg))
if (args.has('--help') || args.has('-h')) {
  console.log(`Usage: dsh-task-interview-setup-voice [--asr | --tts | --all]

  --asr    download the SenseVoice speech-recognition model
  --tts    download the Piper fast-reply voice
  --all    download both (default)
  --help   show this help`)
  process.exit(0)
}
if (unknown.length > 0) {
  console.error(`Unknown option: ${unknown.join(' ')}`)
  console.error('Run with --help to see available options.')
  process.exit(2)
}
const wantAsr = args.has('--asr') || args.size === 0 || args.has('--all')
const wantTts = args.has('--tts') || args.size === 0 || args.has('--all')

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex')
}

async function download(file) {
  if (existsSync(file.path)) {
    if (file.sha256) {
      if (sha256(file.path) === file.sha256) {
        console.log(`✓ ${file.label} already present`)
        return
      }
      console.log(`! ${file.label} is incomplete or outdated, downloading again`)
    } else if (statSync(file.path).size > 1024) {
      console.log(`✓ ${file.label} already present`)
      return
    }
  }
  mkdirSync(dirname(file.path), { recursive: true })
  const part = `${file.path}.part`
  console.log(`↓ ${file.label} …`)
  const response = await fetch(file.url, { redirect: 'follow' })
  if (!response.ok || !response.body) throw new Error(`${file.label}: HTTP ${response.status}`)
  await pipeline(Readable.fromWeb(response.body), createWriteStream(part))
  if (file.sha256 && sha256(part) !== file.sha256) {
    rmSync(part, { force: true })
    throw new Error(`${file.label}: checksum mismatch`)
  }
  renameSync(part, file.path)
  const mb = (statSync(file.path).size / 1024 / 1024).toFixed(1)
  console.log(`✓ ${file.label} (${mb} MB)`)
}

try {
  if (wantAsr) {
    for (const file of ASR_FILES) await download(file)
    console.log(`\nSpeech recognition models ready under ${ASR_DIR}`)
  }
  if (wantTts) {
    for (const file of TTS_FILES) await download(file)
    console.log(`\nPiper model ready under ${TTS_DIR}`)
  }
  console.log('\nRestart DSH (or reload the plugin) and click the microphone to use voice. Typing works even without these models.')
} catch (error) {
  console.error(`\nVoice setup failed: ${error instanceof Error ? error.message : String(error)}`)
  console.error('Check your network/proxy, then rerun this script. You can keep using the plugin by typing.')
  process.exitCode = 1
}
