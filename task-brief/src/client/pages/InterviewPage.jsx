import * as React from 'react'
import TopBar from './TopBar.jsx'
import ChatPanel from './ChatPanel.jsx'
import BriefPanel from './BriefPanel.jsx'
import Composer from './Composer.jsx'
import StartScreen from './StartScreen.jsx'
import EndedScreen from './EndedScreen.jsx'
import ConfirmDialog, { ExecuteDialog } from './Dialogs.jsx'
import { SparkIcon } from './Icons.jsx'
import {
  BRIEF_SECTIONS,
  MAX_ATTACHMENT_CHARS,
  MAX_ATTACHMENTS,
  TEXT_EXTENSIONS,
  briefFilledCount,
  clearStoredSession,
  emptyBrief,
  errorText,
  fileExtension,
  formatClock,
  normalizeBrief,
  normalizeMessages,
  readStoredSession,
  storeSession,
  stripForSpeech,
  uid,
} from './shared.jsx'

const FALLBACK_VOICE = Object.freeze({
  supported: false,
  readiness: 'unavailable',
  preparation: null,
  listening: false,
  transcribing: false,
  interimText: '',
  level: 0,
  error: '语音功能当前不可用',
  language: 'zh',
  languages: ['zh'],
  ttsSupported: false,
  ttsEnabled: false,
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

function useVoiceStore(voice) {
  const subscribe = React.useCallback(
    (onStoreChange) => {
      if (!voice || typeof voice.subscribe !== 'function') return () => {}
      try {
        const unsubscribe = voice.subscribe(onStoreChange)
        return typeof unsubscribe === 'function' ? unsubscribe : () => {}
      } catch (err) {
        return () => {}
      }
    },
    [voice],
  )
  const getSnapshot = React.useCallback(() => {
    if (!voice || typeof voice.getSnapshot !== 'function') return FALLBACK_VOICE
    try {
      return voice.getSnapshot() || FALLBACK_VOICE
    } catch (err) {
      return FALLBACK_VOICE
    }
  }, [voice])
  return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

function mapApiError(err) {
  if (!err) return { message: '请求没有完成，请稍后重试。', retryable: true, restart: false }
  if (err.name === 'AbortError' || err.code === 'aborted') return null
  const message = errorText(err) || '请求没有完成，请稍后重试。'
  if (err.code === 'ended' || err.code === 'interview-not-found') {
    return { message, retryable: false, restart: true }
  }
  if (err.code === 'too-early') return { message, retryable: false, restart: false }
  if (err.code === 'busy') return { message, retryable: true, restart: false }
  return { message, retryable: err.retryable !== false, restart: false }
}

function readTextFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(reader.error || new Error('文件读取失败'))
    reader.readAsText(file)
  })
}

function BootSplash({ text }) {
  return (
    <div className="tb-boot" role="status" aria-live="polite">
      <span className="tb-boot-mark" aria-hidden="true">
        <SparkIcon size={22} />
      </span>
      <p>{text || '正在恢复上次的访谈…'}</p>
      <span className="tb-boot-bar" aria-hidden="true" />
    </div>
  )
}

export default function InterviewPage({ ctx, api, executor, voice, sessionId = null, embedded = false }) {
  const apiRef = React.useRef(api)
  apiRef.current = api
  const executorRef = React.useRef(executor)
  executorRef.current = executor
  const sessionIdRef = React.useRef(sessionId)
  React.useEffect(() => {
    sessionIdRef.current = sessionId
  }, [sessionId])

  const [screen, setScreen] = React.useState('start')
  const screenRef = React.useRef('start')
  React.useEffect(() => {
    screenRef.current = screen
  }, [screen])

  const [restoring, setRestoring] = React.useState(() => Boolean(embedded ? sessionId : readStoredSession()))
  const [starting, setStarting] = React.useState(false)
  const [startError, setStartError] = React.useState(null)

  const [interviewId, setInterviewId] = React.useState(null)
  const interviewIdRef = React.useRef(null)
  React.useEffect(() => {
    interviewIdRef.current = interviewId
  }, [interviewId])

  const [startedAt, setStartedAt] = React.useState(0)
  const [durationMs, setDurationMs] = React.useState(0)
  const [deadline, setDeadline] = React.useState(0)
  const [phase, setPhase] = React.useState('interviewing')
  const [canConclude, setCanConclude] = React.useState(false)
  const [concluded, setConcluded] = React.useState(false)

  const [messages, setMessages] = React.useState([])
  const messagesRef = React.useRef(messages)
  React.useEffect(() => {
    messagesRef.current = messages
  }, [messages])
  const [streaming, setStreaming] = React.useState('')
  const streamingRef = React.useRef('')
  const [thinking, setThinking] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const busyRef = React.useRef(false)
  const [sendError, setSendError] = React.useState(null)

  const [brief, setBrief] = React.useState(() => emptyBrief())
  const prevBriefRef = React.useRef(brief)
  const flashSeqRef = React.useRef(0)
  const [flashes, setFlashes] = React.useState({})

  const [draft, setDraft] = React.useState('')
  const [attachments, setAttachments] = React.useState([])
  const attachmentsRef = React.useRef(attachments)
  React.useEffect(() => {
    attachmentsRef.current = attachments
  }, [attachments])
  const [focusToken, setFocusToken] = React.useState(0)

  const [confirm, setConfirm] = React.useState(null)
  const [ending, setEnding] = React.useState(false)
  const [endedData, setEndedData] = React.useState(null)
  const [endedNotice, setEndedNotice] = React.useState(null)
  const [executeState, setExecuteState] = React.useState({ status: 'idle' })
  const [voiceNotice, setVoiceNotice] = React.useState(null)
  const [micBusy, setMicBusy] = React.useState(false)

  // 完整需求文档（访谈结束后由 Host 生成，导出/执行都以它为主要内容）。
  const [docState, setDocState] = React.useState({ status: 'idle', text: '', error: null })
  const docAbortRef = React.useRef(null)
  // 一键发送执行：先选项目（默认工作区 / 已有项目 / 新建项目）。
  const [executeDialogOpen, setExecuteDialogOpen] = React.useState(false)
  const [executeTargets, setExecuteTargets] = React.useState({ status: 'idle', items: [], error: null })
  const [executeChoice, setExecuteChoice] = React.useState({ mode: 'default', workspaceId: '' })
  const [newProject, setNewProject] = React.useState({ parentPath: '', name: '' })

  const abortRef = React.useRef(null)
  const lastFailedRef = React.useRef(null)
  const lastTranscriptRef = React.useRef({ text: '', at: 0 })
  const sendTextRef = React.useRef(() => {})

  const voiceState = useVoiceStore(voice)
  const voiceRef = React.useRef(voiceState)
  React.useEffect(() => {
    voiceRef.current = voiceState
  }, [voiceState])

  // 录音到达最长时长被自动结束：明确告诉用户，避免以为被截断。
  React.useEffect(() => {
    if (!voiceState || !voiceState.autoStopped) return
    const actions = voice && voice.actions
    if (actions && typeof actions.ackAutoStop === 'function') {
      try {
        actions.ackAutoStop()
      } catch (err) {
        /* ignore */
      }
    }
    const maxMinutes = Math.max(1, Math.round((Number(voiceState.maxRecordingMs) || 600000) / 60000))
    setVoiceNotice(`录音已到最长时长（${maxMinutes} 分钟），已自动结束并发送。可以继续说话或打字补充。`)
  }, [voiceState, voice])

  // 语音识别/录音的错误统一展示在输入栏上方，而不是静默失败。
  React.useEffect(() => {
    const error = voiceState && typeof voiceState.error === 'string' ? voiceState.error : ''
    if (!error) return
    setVoiceNotice(error)
    const actions = voice && voice.actions
    if (actions && typeof actions.clearError === 'function') {
      try {
        actions.clearError()
      } catch (err) {
        /* ignore */
      }
    }
  }, [voiceState, voice])

  function goTo(nextScreen) {
    screenRef.current = nextScreen
    setScreen(nextScreen)
  }

  function applyBrief(raw, options = {}) {
    const next = normalizeBrief(raw)
    const prev = prevBriefRef.current
    const changed = {}
    BRIEF_SECTIONS.forEach((section) => {
      const before = JSON.stringify(prev[section.key] == null ? null : prev[section.key])
      const after = JSON.stringify(next[section.key] == null ? null : next[section.key])
      if (before !== after) {
        flashSeqRef.current += 1
        changed[section.key] = flashSeqRef.current
      }
    })
    prevBriefRef.current = next
    setBrief(next)
    if (!options.silent && Object.keys(changed).length > 0) {
      setFlashes((current) => ({ ...current, ...changed }))
    }
  }

  function applyPhaseEvent(nextPhase, remainingMsValue) {
    if (remainingMsValue != null && Number.isFinite(Number(remainingMsValue))) {
      setDeadline(Date.now() + Math.max(0, Number(remainingMsValue)))
    }
    if (!nextPhase) return
    if (nextPhase === 'concluding') setPhase('concluding')
    else if (nextPhase === 'ended') setPhase('overtime')
    else setPhase(nextPhase)
    if (nextPhase !== 'interviewing') setCanConclude(true)
  }

  function speakIfEnabled(text) {
    const current = voiceRef.current || {}
    const actions = voice && voice.actions
    if (!current.ttsEnabled || !text || !actions || typeof actions.speak !== 'function') return
    try {
      Promise.resolve(actions.speak(stripForSpeech(text))).catch(() => {})
    } catch (err) {
      /* 朗读失败不影响文字流程 */
    }
  }

  function appendAssistant(rawMessage, options = {}) {
    const [message] = normalizeMessages([rawMessage])
    if (!message) return
    setMessages((prev) => [...prev, message])
    if (options.speak !== false) speakIfEnabled(options.speakText || message.text)
  }

  function stopVoice() {
    const actions = voice && voice.actions
    if (!actions) return
    try {
      if (typeof actions.cancelListening === 'function') actions.cancelListening()
    } catch (err) {
      /* ignore */
    }
    try {
      if (typeof actions.stopSpeaking === 'function') Promise.resolve(actions.stopSpeaking()).catch(() => {})
    } catch (err) {
      /* ignore */
    }
  }

  async function fetchSnapshot(id) {
    const fn = apiRef.current && apiRef.current.getSnapshot
    if (!id || typeof fn !== 'function') return null
    let lastError = null
    // 契约是 getSnapshot({ interviewId })，当前宿主实现是 getSnapshot(interviewId)，两种都试一次。
    const attempts = [id, { interviewId: id }]
    for (const arg of attempts) {
      try {
        const snapshot = await fn(arg)
        if (snapshot && typeof snapshot === 'object') return snapshot
      } catch (err) {
        lastError = err
      }
    }
    if (lastError) throw lastError
    return null
  }

  async function fetchSessionSnapshot(id) {
    if (!id) return null
    const apiInstance = apiRef.current
    if (!apiInstance) return null
    try {
      if (typeof apiInstance.getSnapshotForSession === 'function') {
        return await apiInstance.getSnapshotForSession(id)
      }
      if (typeof apiInstance.getSnapshot === 'function') {
        return await apiInstance.getSnapshot({ sessionId: id })
      }
    } catch (err) {
      if (err && err.code === 'interview-not-found') return null
      throw err
    }
    return null
  }

  function applySnapshot(snapshot, options = {}) {
    if (!snapshot || typeof snapshot !== 'object') return false
    if (Number.isFinite(Number(snapshot.startedAt))) setStartedAt(Number(snapshot.startedAt))
    if (Number.isFinite(Number(snapshot.durationMs))) setDurationMs(Number(snapshot.durationMs))
    if (snapshot.remainingMs != null && Number.isFinite(Number(snapshot.remainingMs))) {
      setDeadline(Date.now() + Math.max(0, Number(snapshot.remainingMs)))
    }
    const nextPhase = snapshot.phase === 'concluding' ? 'overtime' : snapshot.phase
    if (nextPhase === 'interviewing' || nextPhase === 'overtime' || nextPhase === 'ended') {
      setPhase(nextPhase)
    }
    if (snapshot.interviewId) {
      interviewIdRef.current = snapshot.interviewId
      setInterviewId(snapshot.interviewId)
    }
    if (nextPhase !== 'interviewing') setCanConclude(true)
    if (snapshot.canConclude) setCanConclude(true)
    if (snapshot.endedAt) setConcluded(true)
    if (Array.isArray(snapshot.messages) && snapshot.messages.length > 0) {
      setMessages(normalizeMessages(snapshot.messages))
    }
    if (snapshot.brief) applyBrief(snapshot.brief, { silent: Boolean(options.silent) })
    return true
  }

  React.useEffect(() => {
    let cancelled = false
    if (embedded) {
      if (!sessionId) {
        setRestoring(false)
        return undefined
      }
      resetLocalState({ clearStorage: false })
      setRestoring(true)
      ;(async () => {
        try {
          const snapshot = await fetchSessionSnapshot(sessionId)
          if (cancelled) return
          if (!snapshot) {
            setRestoring(false)
            return
          }
          const ended = snapshot.endedAt || snapshot.phase === 'ended'
          applySnapshot(snapshot, { silent: true })
          if (ended) {
            const transcript = normalizeMessages(snapshot.messages)
            if (typeof snapshot.document === 'string' && snapshot.document.length > 0) {
              setDocState({ status: 'ready', text: snapshot.document, error: null })
            }
            setEndedData({
              interviewId: snapshot.interviewId || sessionId,
              brief: normalizeBrief(snapshot.brief),
              transcript,
              endedAt: Number(snapshot.endedAt) || Date.now(),
              startedAt: Number(snapshot.startedAt) || 0,
              durationMs: Number(snapshot.durationMs) || 0,
            })
            setPhase('ended')
            goTo('ended')
          } else {
            goTo('interview')
          }
        } catch (err) {
          if (!cancelled) setStartError(`读取当前对话的任务记录失败：${errorText(err) || '请稍后重试'}`)
        } finally {
          if (!cancelled) setRestoring(false)
        }
      })()
      return () => {
        cancelled = true
      }
    }
    const stored = readStoredSession()
    if (!stored || !stored.interviewId) {
      setRestoring(false)
      return undefined
    }
    ;(async () => {
      try {
        const snapshot = await fetchSnapshot(stored.interviewId)
        if (cancelled) return
        if (!snapshot) throw new Error('无法恢复访谈')
        const ended = snapshot.endedAt || snapshot.phase === 'ended'
        applySnapshot(snapshot, { silent: true })
        if (ended) {
          const transcript = normalizeMessages(snapshot.messages)
          if (typeof snapshot.document === 'string' && snapshot.document.length > 0) {
            setDocState({ status: 'ready', text: snapshot.document, error: null })
          }
          setEndedData({
            interviewId: stored.interviewId,
            brief: normalizeBrief(snapshot.brief || stored.brief),
            transcript: transcript.length ? transcript : normalizeMessages(stored.messages),
            endedAt: Number(snapshot.endedAt) || stored.endedAt || Date.now(),
            startedAt: Number(snapshot.startedAt) || stored.startedAt || 0,
            durationMs: Number(snapshot.durationMs) || stored.durationMs || 0,
          })
          setPhase('ended')
          goTo('ended')
        } else {
          goTo('interview')
        }
      } catch (err) {
        if (!cancelled) clearStoredSession()
      } finally {
        if (!cancelled) setRestoring(false)
      }
    })()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [embedded, sessionId])

  // 刷新/重载后恢复到结束页时，补生成完整需求文档（首次结束时的生成状态不会持久化）。
  React.useEffect(() => {
    if (screen !== 'ended') return
    if (!endedData || !endedData.interviewId) return
    if (docState.status !== 'idle') return
    startDocumentGeneration(endedData.interviewId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, endedData, docState.status])

  React.useEffect(() => {
    return () => {
      if (abortRef.current) {
        try {
          abortRef.current.abort()
        } catch (err) {
          /* ignore */
        }
      }
      const actions = voice && voice.actions
      if (actions) {
        try {
          if (typeof actions.cancelListening === 'function') actions.cancelListening()
        } catch (err) {
          /* ignore */
        }
        try {
          if (typeof actions.stopSpeaking === 'function') actions.stopSpeaking()
        } catch (err) {
          /* ignore */
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voice])

  async function handleStart(durationSec) {
    const seconds = Number(durationSec)
    if (!Number.isFinite(seconds) || seconds < 60 || seconds > 10800) {
      setStartError('访谈时长需要在 1–180 分钟之间。')
      return
    }
    if (starting) return
    const apiInstance = apiRef.current
    if (!apiInstance || typeof apiInstance.startInterview !== 'function') {
      setStartError('访谈服务尚未就绪，请稍后重试。')
      return
    }
    const targetSessionId = embedded ? String(sessionIdRef.current || '') : ''
    if (embedded && !targetSessionId) {
      setStartError('请先打开一个对话，再从该对话右上角的任务布置按钮进入。')
      return
    }
    setStarting(true)
    setStartError(null)
    try {
      let contextText = ''
      if (targetSessionId) {
        const executorInstance = executorRef.current
        if (!executorInstance || typeof executorInstance.collectSessionContext !== 'function') {
          throw new Error('读取当前对话的服务尚未就绪，请稍后重试。')
        }
        const contextInfo = await executorInstance.collectSessionContext(targetSessionId)
        contextText = contextInfo && typeof contextInfo.text === 'string' ? contextInfo.text : ''
      }
      const request = { durationSec: seconds }
      if (targetSessionId) {
        request.sessionId = targetSessionId
        request.context = contextText
        request.carryPrevious = true
      }
      const snapshot = await apiInstance.startInterview(request)
      if (!snapshot || typeof snapshot !== 'object') throw new Error('访谈服务返回了空结果。')
      const nextStartedAt = Number(snapshot.startedAt) || Date.now()
      const nextDurationMs = Number(snapshot.durationMs) || seconds * 1000
      const remaining = snapshot.remainingMs != null ? Number(snapshot.remainingMs) : nextDurationMs
      setInterviewId(snapshot.interviewId || null)
      interviewIdRef.current = snapshot.interviewId || null
      setStartedAt(nextStartedAt)
      setDurationMs(nextDurationMs)
      setDeadline(Date.now() + Math.max(0, remaining))
      setPhase(snapshot.phase === 'concluding' ? 'overtime' : snapshot.phase || 'interviewing')
      setCanConclude(Boolean(snapshot.canConclude))
      setConcluded(Boolean(snapshot.endedAt))
      const seeded = normalizeMessages(snapshot.messages)
      const fallback = normalizeMessages(snapshot.message ? [snapshot.message] : [])
      setMessages(seeded.length ? seeded : fallback)
      speakIfEnabled(snapshot.speak || '')
      prevBriefRef.current = emptyBrief()
      setBrief(emptyBrief())
      applyBrief(snapshot.brief || emptyBrief(), { silent: true })
      setFlashes({})
      setSendError(null)
      setEndedData(null)
      setEndedNotice(null)
      setExecuteState({ status: 'idle' })
      setExecuteDialogOpen(false)
      cancelDocumentGeneration()
      setDocState({ status: 'idle', text: '', error: null })
      setDraft('')
      setAttachments([])
      attachmentsRef.current = []
      setVoiceNotice(null)
      setStreaming('')
      streamingRef.current = ''
      goTo('interview')
      setFocusToken((token) => token + 1)
      if (!embedded) {
        storeSession({
          interviewId: snapshot.interviewId || null,
          durationMs: nextDurationMs,
          startedAt: nextStartedAt,
          phase: snapshot.phase || 'interviewing',
        })
      }
    } catch (err) {
      const message = errorText(err) || '启动访谈失败，请稍后重试。'
      if (screenRef.current === 'ended') {
        setEndedNotice({ tone: 'error', text: `开始新一轮失败：${message}` })
      } else {
        setStartError(message)
      }
    } finally {
      setStarting(false)
    }
  }

  async function sendMessage(input) {
    const payload = input || {}
    const apiInstance = apiRef.current
    const id = interviewIdRef.current
    if (busyRef.current || !id || screenRef.current !== 'interview') return
    const wireText = String(payload.wireText || '')
    if (!wireText.trim()) return
    if (!apiInstance || typeof apiInstance.chat !== 'function') {
      setSendError({ message: '访谈服务尚未就绪，请稍后重试。', retryable: false, restart: false })
      return
    }
    busyRef.current = true
    setBusy(true)
    setSendError(null)
    setThinking(true)
    setStreaming('')
    streamingRef.current = ''
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    abortRef.current = controller
    const signal = controller ? controller.signal : undefined
    const attachmentNames = Array.isArray(payload.attachments) ? payload.attachments : []
    if (payload.appendLocal !== false) {
      const displayText = String(payload.displayText || '').trim()
      const localMessage = {
        id: uid('local'),
        role: 'user',
        text: displayText || (attachmentNames.length ? `已发送 ${attachmentNames.length} 个附件` : ''),
        at: Date.now(),
        attachments: attachmentNames,
      }
      if (localMessage.text) setMessages((prev) => [...prev, localMessage])
    }
    const sink = { done: null, error: null, speak: '' }
    let rerun = null
    const onEvent = (event) => {
      if (!event || !event.type) return
      if (event.type === 'delta' && typeof event.text === 'string') {
        if (!event.text) return
        setThinking(false)
        streamingRef.current += event.text
        setStreaming(streamingRef.current)
      } else if (event.type === 'brief' && event.brief) {
        applyBrief(event.brief)
      } else if (event.type === 'phase') {
        applyPhaseEvent(event.phase, event.remainingMs)
      } else if (event.type === 'speak' && typeof event.text === 'string') {
        sink.speak = event.text
      } else if (event.type === 'done') {
        sink.done = event
      } else if (event.type === 'error') {
        sink.error = event
      }
    }
    try {
      const request = { interviewId: id, text: wireText, signal, onEvent }
      await apiInstance.chat(request, { signal, onEvent })
      if (sink.done) {
        if (sink.done.brief) applyBrief(sink.done.brief)
        if (sink.done.message) appendAssistant(sink.done.message, { speakText: sink.done.speak || sink.speak })
        if (sink.done.phase) {
          applyPhaseEvent(sink.done.phase === 'concluding' ? 'overtime' : sink.done.phase, sink.done.remainingMs)
        }
        if (sink.done.canConclude) setCanConclude(true)
        lastFailedRef.current = null
      } else if (streamingRef.current.trim()) {
        appendAssistant({ role: 'assistant', text: streamingRef.current, at: Date.now() })
      }
    } catch (err) {
      const failure = mapApiError(err)
      if (failure) {
        if (streamingRef.current.trim()) {
          appendAssistant({ role: 'assistant', text: streamingRef.current, at: Date.now(), kind: 'failed' }, { speak: false })
        }
        // 继续聊之后宿主可能仍返回 409 ended：刷新后自动重试一次（Lead 约定）。
        if (err && err.code === 'ended' && !payload.retriedAfterEnd && screenRef.current === 'interview') {
          rerun = { ...payload, appendLocal: false, retriedAfterEnd: true }
        } else {
          lastFailedRef.current = failure.retryable ? { ...payload, appendLocal: false } : null
          setSendError(failure)
        }
      }
    } finally {
      busyRef.current = false
      abortRef.current = null
      setBusy(false)
      setThinking(false)
      setStreaming('')
      streamingRef.current = ''
    }
    if (rerun) {
      window.setTimeout(() => {
        sendMessage(rerun)
      }, 120)
    }
  }

  sendTextRef.current = (text) => {
    sendMessage({ wireText: text, displayText: text })
  }

  function acceptTranscript(rawText) {
    const value = String(rawText || '').trim()
    if (!value) return
    const now = Date.now()
    const last = lastTranscriptRef.current
    if (last.text === value && now - last.at < 2000) return
    lastTranscriptRef.current = { text: value, at: now }
    if (screenRef.current !== 'interview' || busyRef.current) {
      setVoiceNotice('语音已识别，但当前暂时无法发送，请稍后再试。')
      return
    }
    setVoiceNotice(null)
    sendTextRef.current(value)
  }

  React.useEffect(() => {
    const actions = voice && voice.actions
    if (!actions || typeof actions.setTranscriptHandler !== 'function') return undefined
    try {
      actions.setTranscriptHandler((text) => acceptTranscript(text))
    } catch (err) {
      return undefined
    }
    return () => {
      try {
        actions.setTranscriptHandler(null)
      } catch (err) {
        /* ignore */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voice])

  async function handleMicToggle() {
    if (micBusy) return
    const actions = voice && voice.actions
    const state = voiceRef.current || {}
    const readiness = state.readiness
    if (!actions || !state.supported) return
    if (state.transcribing) {
      setVoiceNotice(null)
      if (typeof actions.cancelListening === 'function') {
        try {
          await actions.cancelListening()
        } catch {
          /* ignore */
        }
      }
      return
    }
    if (readiness === 'unavailable' || readiness === 'checking' || readiness === 'preparing') return
    setVoiceNotice(null)
    setMicBusy(true)
    try {
      if (readiness === 'needs-setup' || readiness === 'error') {
        if (typeof actions.prepare !== 'function') {
          setVoiceNotice('语音功能暂时不可用，可以直接打字发送。')
          return
        }
        await actions.prepare()
        return
      }
      if (state.listening) {
        if (typeof actions.stopListening !== 'function') return
        const text = await actions.stopListening()
        if (text) acceptTranscript(text)
        return
      }
      if (typeof actions.startListening !== 'function') return
      // 开始录音前先停掉正在播放/合成的回复语音，避免把 AI 的声音录进去。
      if ((state.speaking || state.ttsSynthesizing) && typeof actions.stopSpeaking === 'function') {
        try {
          Promise.resolve(actions.stopSpeaking()).catch(() => {})
        } catch (err) {
          /* ignore */
        }
      }
      await actions.startListening()
    } catch (err) {
      setVoiceNotice(errorText(err) || '语音操作没有成功，可以直接打字发送。')
    } finally {
      setMicBusy(false)
    }
  }

  function handleToggleTts() {
    const actions = voice && voice.actions
    if (!actions) return
    const state = voiceRef.current || {}
    try {
      if ((state.speaking || state.ttsSynthesizing) && typeof actions.stopSpeaking === 'function') {
        Promise.resolve(actions.stopSpeaking()).catch(() => {})
        return
      }
      if (typeof actions.toggleTts === 'function') actions.toggleTts()
    } catch (err) {
      setVoiceNotice('语音朗读暂时不可用。')
    }
  }

  function readAttachment(attachment) {
    const file = attachment.file
    if (!file) {
      patchAttachment(attachment.id, { status: 'error', error: '文件不可用' })
      return
    }
    if (attachment.size > 2 * 1024 * 1024) {
      patchAttachment(attachment.id, { status: 'error', error: '文件超过 2MB，仅发送文件名' })
      return
    }
    readTextFile(file)
      .then((raw) => {
        const truncated = raw.length > MAX_ATTACHMENT_CHARS
        patchAttachment(attachment.id, {
          status: 'ready',
          content: truncated ? raw.slice(0, MAX_ATTACHMENT_CHARS) : raw,
          truncated,
        })
      })
      .catch((err) => {
        patchAttachment(attachment.id, { status: 'error', error: errorText(err) || '读取失败' })
      })
  }

  function patchAttachment(id, patch) {
    setAttachments((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }

  function handleAddFiles(fileList) {
    const files = Array.from(fileList || [])
    if (!files.length) return
    const current = attachmentsRef.current
    const room = Math.max(0, MAX_ATTACHMENTS - current.length)
    if (room <= 0) return
    const created = files.slice(0, room).map((file) => {
      const ext = fileExtension(file.name)
      const isText = TEXT_EXTENSIONS.has(ext) || (file.type || '').indexOf('text/') === 0
      return {
        id: uid('att'),
        name: file.name || '未命名附件',
        size: Number(file.size) || 0,
        ext,
        kind: isText ? 'text' : 'file',
        status: isText ? 'reading' : 'ready',
        content: '',
        truncated: false,
        error: null,
        file,
      }
    })
    const nextList = [...current, ...created]
    attachmentsRef.current = nextList
    setAttachments(nextList)
    created.forEach((attachment) => {
      if (attachment.kind === 'text') readAttachment(attachment)
    })
  }

  function handleRemoveAttachment(id) {
    const nextList = attachmentsRef.current.filter((item) => item.id !== id)
    attachmentsRef.current = nextList
    setAttachments(nextList)
  }

  function handleComposerSend() {
    if (busyRef.current || ending) return
    const list = attachmentsRef.current
    if (list.some((item) => item.status === 'reading')) return
    const usable = list.filter((item) => item.status === 'ready' || item.status === 'error')
    const text = draft.trim()
    if (!text && usable.length === 0) return
    const wireParts = []
    usable.forEach((attachment) => {
      if (attachment.kind === 'text' && attachment.status === 'ready' && attachment.content) {
        wireParts.push(`【附件：${attachment.name}】\n${attachment.content}`)
      } else {
        wireParts.push(`【附件：${attachment.name}】（未读取内容，仅告知文件名）`)
      }
    })
    const wireText = wireParts.length ? `${wireParts.join('\n\n')}${text ? `\n\n${text}` : ''}` : text
    setDraft('')
    setAttachments([])
    attachmentsRef.current = []
    setFocusToken((token) => token + 1)
    sendMessage({ wireText, displayText: text, attachments: usable.map((item) => item.name) })
  }

  function handleSuggestion(text) {
    setDraft(text)
    setFocusToken((token) => token + 1)
  }

  function handleTimeUp() {
    setCanConclude(true)
    setPhase((current) => (current === 'interviewing' ? 'overtime' : current))
  }

  function handleRetry() {
    if (busyRef.current) return
    const last = lastFailedRef.current
    if (!last) {
      setSendError(null)
      return
    }
    sendMessage({ ...last, appendLocal: false })
  }

  async function runConclude(options = {}) {
    const apiInstance = apiRef.current
    const id = interviewIdRef.current
    if (busyRef.current || !id) return
    if (!apiInstance || typeof apiInstance.conclude !== 'function') {
      if (!options.silent) setSendError({ message: '结论服务尚未就绪，请稍后重试。', retryable: false, restart: false })
      return
    }
    busyRef.current = true
    setBusy(true)
    setSendError(null)
    setThinking(true)
    setStreaming('')
    streamingRef.current = ''
    setPhase('concluding')
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    abortRef.current = controller
    const signal = controller ? controller.signal : undefined
    const sink = { done: null, error: null, speak: '' }
    const onEvent = (event) => {
      if (!event || !event.type) return
      if (event.type === 'delta' && typeof event.text === 'string') {
        if (!event.text) return
        setThinking(false)
        streamingRef.current += event.text
        setStreaming(streamingRef.current)
      } else if (event.type === 'brief' && event.brief) {
        applyBrief(event.brief)
      } else if (event.type === 'phase') {
        if (event.phase === 'concluding') setPhase('concluding')
        if (event.remainingMs != null && Number.isFinite(Number(event.remainingMs))) {
          setDeadline(Date.now() + Math.max(0, Number(event.remainingMs)))
        }
        if (event.canConclude) setCanConclude(true)
      } else if (event.type === 'speak' && typeof event.text === 'string') {
        sink.speak = event.text
      } else if (event.type === 'done') {
        sink.done = event
      } else if (event.type === 'error') {
        sink.error = event
      }
    }
    try {
      const request = { interviewId: id, signal, onEvent }
      await apiInstance.conclude(request, { signal, onEvent })
      if (sink.done) {
        if (sink.done.brief) applyBrief(sink.done.brief)
        if (sink.done.message) appendAssistant(sink.done.message, { speakText: sink.done.speak || sink.speak })
        if (sink.done.remainingMs != null && Number.isFinite(Number(sink.done.remainingMs))) {
          setDeadline(Date.now() + Math.max(0, Number(sink.done.remainingMs)))
        }
        setPhase('overtime')
        setCanConclude(true)
        setConcluded(true)
      } else if (streamingRef.current.trim()) {
        appendAssistant({ role: 'assistant', text: streamingRef.current, at: Date.now(), kind: 'conclusion' })
        setConcluded(true)
      }
      lastFailedRef.current = null
    } catch (err) {
      const failure = mapApiError(err)
      if (streamingRef.current.trim()) {
        appendAssistant({ role: 'assistant', text: streamingRef.current, at: Date.now(), kind: 'conclusion' }, { speak: false })
      }
      setPhase((current) => (current === 'concluding' ? 'overtime' : current))
      if (failure && !options.silent) setSendError(failure)
    } finally {
      busyRef.current = false
      abortRef.current = null
      setBusy(false)
      setThinking(false)
      setStreaming('')
      streamingRef.current = ''
    }
  }

  function handleConclude() {
    if (busyRef.current || phase === 'concluding') return
    runConclude({})
  }

  async function finishInterview() {
    const apiInstance = apiRef.current
    const id = interviewIdRef.current
    const fallbackBrief = normalizeBrief(prevBriefRef.current)
    const fallbackTranscript = normalizeMessages(messagesRef.current)
    let nextData
    let notice = null
    const endAbort = typeof AbortController === 'function' ? new AbortController() : null
    const endTimer = endAbort
      ? setTimeout(() => {
          try {
            endAbort.abort()
          } catch (err) {
            /* ignore */
          }
        }, 20000)
      : null
    try {
      if (!apiInstance || typeof apiInstance.endInterview !== 'function') throw new Error('访谈服务尚未就绪')
      const result = await apiInstance.endInterview({ interviewId: id }, endAbort ? endAbort.signal : undefined)
      const remoteBrief = result && result.brief ? normalizeBrief(result.brief) : null
      const transcript = normalizeMessages(result && result.transcript)
      nextData = {
        interviewId: id,
        brief: remoteBrief || fallbackBrief,
        transcript: transcript.length ? transcript : fallbackTranscript,
        document: result && typeof result.document === 'string' ? result.document : '',
        endedAt: Number(result && result.endedAt) || Date.now(),
        startedAt,
        durationMs,
      }
    } catch (err) {
      nextData = {
        interviewId: id,
        brief: fallbackBrief,
        transcript: fallbackTranscript,
        document: '',
        endedAt: Date.now(),
        startedAt,
        durationMs,
      }
      notice = {
        tone: 'error',
        text: `服务端结束访谈失败：${errorText(err) || '网络异常'}。已保留当前整理结果。`,
      }
    } finally {
      if (endTimer !== null) clearTimeout(endTimer)
    }
    applyBrief(nextData.brief, { silent: true })
    setEndedData(nextData)
    setEndedNotice(notice)
    setExecuteState({ status: 'idle' })
    setPhase('ended')
    setConcluded(true)
    setSendError(null)
    setThinking(false)
    setStreaming('')
    streamingRef.current = ''
    if (nextData.document) setDocState({ status: 'ready', text: nextData.document, error: null })
    else startDocumentGeneration(id)
    goTo('ended')
    if (!embedded) {
      storeSession({
        interviewId: id,
        durationMs,
        startedAt,
        phase: 'ended',
        brief: nextData.brief,
        messages: nextData.transcript,
        endedAt: nextData.endedAt,
      })
    }
    stopVoice()
  }

  async function confirmEndAction() {
    if (ending) return
    setConfirm(null)
    setEnding(true)
    if (abortRef.current) {
      try {
        abortRef.current.abort()
      } catch (err) {
        /* ignore */
      }
    }
    if (canConclude && !concluded && phase !== 'concluding') {
      try {
        await runConclude({ silent: true })
      } catch (err) {
        /* 结论失败时仍然允许结束 */
      }
    }
    await finishInterview()
    setEnding(false)
  }

  function handleContinue() {
    cancelDocumentGeneration()
    setDocState({ status: 'idle', text: '', error: null })
    setEndedData(null)
    setEndedNotice(null)
    setExecuteState({ status: 'idle' })
    setSendError(null)
    setConcluded(false)
    // Continuing early (before the chosen duration elapsed) must not unlock
    // the conclusion; the server enforces this too, but the timer should stay honest.
    const now = Date.now()
    const overtime = Boolean(endedData) && now >= Number(endedData.startedAt || 0) + Number(endedData.durationMs || 0)
    setCanConclude(overtime)
    setPhase(overtime ? 'overtime' : 'interviewing')
    goTo('interview')
    setFocusToken((token) => token + 1)
    const id = interviewIdRef.current
    if (id) {
      fetchSnapshot(id)
        .then((snapshot) => {
          if (!snapshot) return
          if (snapshot.endedAt || snapshot.phase === 'ended') return
          applySnapshot(snapshot, { silent: true })
        })
        .catch(() => {})
    }
  }

  function resetLocalState({ clearStorage = !embedded, screen: nextScreen = 'start' } = {}) {
    const actions = voice && voice.actions
    if (actions) {
      try {
        if (typeof actions.cancelListening === 'function') actions.cancelListening()
      } catch (err) {
        /* ignore */
      }
      try {
        if (typeof actions.stopSpeaking === 'function') actions.stopSpeaking()
      } catch (err) {
        /* ignore */
      }
    }
    if (abortRef.current) {
      try {
        abortRef.current.abort()
      } catch (err) {
        /* ignore */
      }
    }
    if (clearStorage) clearStoredSession()
    setInterviewId(null)
    interviewIdRef.current = null
    setStartedAt(0)
    setDurationMs(0)
    setDeadline(0)
    setPhase('interviewing')
    setCanConclude(false)
    setConcluded(false)
    setMessages([])
    setStreaming('')
    streamingRef.current = ''
    setThinking(false)
    setBusy(false)
    busyRef.current = false
    setSendError(null)
    prevBriefRef.current = emptyBrief()
    setBrief(emptyBrief())
    setFlashes({})
    setDraft('')
    setAttachments([])
    attachmentsRef.current = []
    setFocusToken(0)
    setConfirm(null)
    setEnding(false)
    cancelDocumentGeneration()
    setDocState({ status: 'idle', text: '', error: null })
    setEndedData(null)
    setEndedNotice(null)
    setExecuteState({ status: 'idle' })
    setExecuteDialogOpen(false)
    setVoiceNotice(null)
    setMicBusy(false)
    setStartError(null)
    setStarting(false)
    setRestoring(false)
    lastFailedRef.current = null
    lastTranscriptRef.current = { text: '', at: 0 }
    goTo(nextScreen)
  }

  function resetToStart() {
    resetLocalState()
  }

  function cancelDocumentGeneration() {
    const controller = docAbortRef.current
    docAbortRef.current = null
    if (controller) {
      try {
        controller.abort()
      } catch (err) {
        /* ignore */
      }
    }
  }

  function startDocumentGeneration(id, options = {}) {
    const target = id ?? interviewIdRef.current
    if (!target) {
      setDocState({ status: 'error', text: '', error: '访谈已失效，无法生成完整文档' })
      return
    }
    const executorInstance = executorRef.current
    if (!executorInstance || typeof executorInstance.generateDocument !== 'function') {
      setDocState({ status: 'error', text: '', error: '文档服务尚未就绪' })
      return
    }
    cancelDocumentGeneration()
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    docAbortRef.current = controller
    setDocState({ status: 'loading', text: '', error: null })
    executorInstance
      .generateDocument(target, {
        refresh: options.refresh === true,
        signal: controller ? controller.signal : undefined,
        onDelta(text) {
          setDocState(current => ({ ...current, status: 'loading', text: current.text + text }))
        },
      })
      .then(result => {
        const markdown = result && typeof result.markdown === 'string' ? result.markdown.trim() : ''
        if (markdown.length === 0) throw new Error('生成的文档为空，请重试')
        setDocState({ status: 'ready', text: markdown, error: null })
      })
      .catch(err => {
        if (controller && controller.signal.aborted) return
        setDocState({ status: 'error', text: '', error: errorText(err) || '生成完整文档失败，可以重试' })
      })
      .finally(() => {
        if (docAbortRef.current === controller) docAbortRef.current = null
      })
  }

  function handleRetryDocument() {
    startDocumentGeneration(endedData && endedData.interviewId, { refresh: true })
  }

  function handleExport() {
    if (!endedData) return
    if (docState.status === 'loading') {
      setEndedNotice({ tone: 'ok', text: '完整文档还在生成，几秒后再导出即可。' })
      return
    }
    if (docState.status !== 'ready' || docState.text.trim().length === 0) {
      setEndedNotice({ tone: 'error', text: '完整文档还没生成成功，请先点“重试”生成文档后再导出。' })
      return
    }
    const executorInstance = executorRef.current
    try {
      if (!executorInstance || typeof executorInstance.exportMarkdown !== 'function') {
        throw new Error('导出服务尚未就绪')
      }
      const document = docState.status === 'ready' ? docState.text : ''
      const filename = executorInstance.exportMarkdown(endedData.brief, endedData.transcript, document)
      setEndedNotice({ tone: 'ok', text: filename ? `已导出 ${filename}` : '需求文档已导出。' })
    } catch (err) {
      setEndedNotice({ tone: 'error', text: `导出失败：${errorText(err) || '请稍后重试'}` })
    }
  }

  function openExecuteDialog() {
    if (!endedData || executeState.status === 'running') return
    if (docState.status !== 'ready' || docState.text.trim().length === 0) {
      setEndedNotice({ tone: 'error', text: '完整文档还没生成成功，请先点“重试”生成文档后再发送执行。' })
      return
    }
    setExecuteDialogOpen(true)
    if (executeTargets.status === 'loading') return
    setExecuteTargets({ status: 'loading', items: [], error: null })
    const executorInstance = executorRef.current
    ;(async () => {
      try {
        const items = executorInstance && typeof executorInstance.listWorkspaces === 'function' ? await executorInstance.listWorkspaces() : []
        let home = ''
        if (executorInstance && typeof executorInstance.getHomeDirectory === 'function') {
          try {
            home = await executorInstance.getHomeDirectory()
          } catch (err) {
            home = ''
          }
        }
        setExecuteTargets({ status: 'ready', items: Array.isArray(items) ? items : [], error: null })
        setNewProject(current => (current.parentPath ? current : { ...current, parentPath: home || '' }))
      } catch (err) {
        setExecuteTargets({ status: 'error', items: [], error: errorText(err) || '读取项目列表失败' })
      }
    })()
  }

  async function confirmExecute() {
    if (!endedData || executeState.status === 'running') return
    if (docState.status !== 'ready' || docState.text.trim().length === 0) {
      setExecuteDialogOpen(false)
      setEndedNotice({ tone: 'error', text: '完整文档尚未生成成功，请稍后重试。' })
      return
    }
    const executorInstance = executorRef.current
    setExecuteDialogOpen(false)
    setExecuteState({ status: 'running' })
    try {
      if (!executorInstance || typeof executorInstance.executeBrief !== 'function') {
        throw new Error('执行服务尚未就绪，请稍后重试。')
      }
      let workspaceId = ''
      if (executeChoice.mode === 'workspace') workspaceId = executeChoice.workspaceId
      if (executeChoice.mode === 'new') {
        const project = await executorInstance.createProject({
          parentPath: newProject.parentPath,
          name: newProject.name,
        })
        workspaceId = project && project.workspaceId ? project.workspaceId : ''
      }
      const document = docState.status === 'ready' ? docState.text : ''
      const result = await executorInstance.executeBrief(endedData.brief, endedData.transcript, { workspaceId, document })
      setExecuteState({ status: 'done', sessionId: result && result.sessionId })
      setEndedNotice({ tone: 'ok', text: '已创建执行会话，会在左侧出现并逐项执行。' })
    } catch (err) {
      console.warn('[task-interview] execute failed:', err)
      setExecuteState({ status: 'error', error: errorText(err) || '发送执行失败，请稍后重试。' })
      setEndedNotice({ tone: 'error', text: `发送执行失败：${errorText(err) || '请稍后重试'}` })
    }
  }

  async function sendFollowUp() {
    if (!embedded || !endedData || executeState.status === 'running' || executeState.status === 'done') return
    if (docState.status !== 'ready' || docState.text.trim().length === 0) {
      setEndedNotice({ tone: 'error', text: '完整文档还没生成成功，请先点“重试”生成文档后再发送。' })
      return
    }
    const targetSessionId = sessionIdRef.current
    if (!targetSessionId) {
      setEndedNotice({ tone: 'error', text: '当前对话已不在，请回到该对话后重新打开任务布置。' })
      return
    }
    const executorInstance = executorRef.current
    if (!executorInstance || typeof executorInstance.executeFollowUp !== 'function') {
      setEndedNotice({ tone: 'error', text: '发送服务尚未就绪，请稍后重试。' })
      return
    }
    setExecuteState({ status: 'running' })
    setEndedNotice(null)
    try {
      const result = await executorInstance.executeFollowUp(endedData.brief, {
        sessionId: targetSessionId,
        document: docState.text,
      })
      setExecuteState({ status: 'done', sessionId: result && result.sessionId, followUp: true })
      setEndedNotice({ tone: 'ok', text: '已发送到当前对话，它会接着处理这次调整。' })
      const apiInstance = apiRef.current
      if (apiInstance && typeof apiInstance.markDelivered === 'function') {
        try {
          await apiInstance.markDelivered({ interviewId: endedData.interviewId })
        } catch (err) {
          // The message is already queued; marking delivery is best-effort.
        }
      }
    } catch (err) {
      console.warn('[task-interview] follow-up failed:', err)
      setExecuteState({ status: 'error', error: errorText(err) || '发送调整失败，请稍后重试。' })
      setEndedNotice({ tone: 'error', text: `发送调整失败：${errorText(err) || '请稍后重试'}` })
    }
  }

  async function handleNextRound() {
    if (starting || executeState.status === 'running') return
    await handleStart(300)
  }

  const elapsedMs = deadline ? Math.max(0, durationMs - Math.max(0, deadline - Date.now())) : 0
  const completed = briefFilledCount(prevBriefRef.current)
  const confirmIsEnd = Boolean(confirm && confirm.kind === 'end')

  const executeDialog = (
    <ExecuteDialog
      open={executeDialogOpen}
      targets={executeTargets}
      choice={executeChoice}
      newProject={newProject}
      loading={executeState.status === 'running'}
      onChoiceChange={setExecuteChoice}
      onNewProjectChange={setNewProject}
      onConfirm={confirmExecute}
      onCancel={() => setExecuteDialogOpen(false)}
    />
  )

  const confirmDialog = (
    <ConfirmDialog
      open={Boolean(confirm)}
      title={confirmIsEnd ? '结束这次访谈？' : '重新开始访谈？'}
      message={
        confirmIsEnd
          ? embedded
            ? '结束后会整理出这一轮的调整需求，可以发回当前对话继续处理。'
            : '结束后会整理出完整需求文档，可以导出 Markdown，也可以一键发送到新会话执行。'
          : '当前访谈内容会被清空，已整理的需求文档不会保留。'
      }
      detail={confirmIsEnd ? `已进行 ${formatClock(elapsedMs)} · 需求完成度 ${completed}/${BRIEF_SECTIONS.length}` : null}
      confirmLabel={confirmIsEnd ? '结束访谈并整理' : '重新开始'}
      cancelLabel="再想想"
      tone={confirm && confirm.kind === 'restart' ? 'danger' : 'default'}
      loading={Boolean(confirmIsEnd && ending)}
      onConfirm={confirmIsEnd ? confirmEndAction : resetToStart}
      onCancel={() => setConfirm(null)}
    />
  )

  if (restoring) {
    return (
      <div className={`tb-shell tb-page${embedded ? ' tb-embedded' : ''}`} data-screen="restoring">
        <BootSplash />
      </div>
    )
  }

  if (screen === 'ended') {
    return (
      <div className={`tb-shell tb-page${embedded ? ' tb-embedded' : ''}`} data-screen="ended">
        {endedData ? (
          <EndedScreen
            data={endedData}
            executeState={executeState}
            notice={endedNotice}
            docState={docState}
            embedded={embedded}
            starting={starting}
            onExport={handleExport}
            onExecute={embedded ? sendFollowUp : openExecuteDialog}
            onContinue={handleContinue}
            onNextRound={embedded ? handleNextRound : null}
            onRestart={() => setConfirm({ kind: 'restart' })}
            onRetryDocument={handleRetryDocument}
          />
        ) : (
          <BootSplash text="正在整理需求文档…" />
        )}
        {executeDialog}
        {confirmDialog}
      </div>
    )
  }

  if (screen !== 'interview') {
    return (
      <div className={`tb-shell tb-page${embedded ? ' tb-embedded' : ''}`} data-screen="start">
        <StartScreen
          onStart={handleStart}
          starting={starting}
          error={startError || (embedded && !sessionId ? '请先打开一个对话，再从该对话右上角的任务布置按钮进入。' : null)}
          voiceState={voiceState}
          embedded={embedded}
          blocked={Boolean(embedded && !sessionId)}
        />
        {confirmDialog}
      </div>
    )
  }

  const readingAttachments = attachments.some((item) => item.status === 'reading')
  const usableAttachments = attachments.filter((item) => item.status === 'ready' || item.status === 'error')
  const canSend = !readingAttachments && (draft.trim().length > 0 || usableAttachments.length > 0)

  return (
    <div className={`tb-shell tb-page is-interview${embedded ? ' tb-embedded' : ''}`} data-screen="interview">
      <div className="tb-interview">
        <TopBar
          phase={phase}
          deadline={deadline}
          durationMs={durationMs}
          canConclude={canConclude}
          busy={busy || ending}
          onConclude={handleConclude}
          onEnd={() => setConfirm({ kind: 'end' })}
          onTimeUp={handleTimeUp}
        />
        <div className="tb-workspace">
          <ChatPanel
            messages={messages}
            streaming={streaming}
            thinking={thinking}
            sendError={sendError}
            phase={phase}
            onRetry={handleRetry}
            onRestart={() => setConfirm({ kind: 'restart' })}
            onUseSuggestion={handleSuggestion}
          />
          <BriefPanel
            brief={brief}
            completed={completed}
            flashes={flashes}
            phase={phase}
            concluded={concluded}
          />
        </div>
        <Composer
          value={draft}
          onChange={setDraft}
          onSend={handleComposerSend}
          busy={busy}
          canSend={canSend}
          attachments={attachments}
          readingAttachments={readingAttachments}
          onAddFiles={handleAddFiles}
          onRemoveAttachment={handleRemoveAttachment}
          voiceState={voiceState}
          voiceActions={voice && voice.actions}
          onMicToggle={handleMicToggle}
          micBusy={micBusy}
          onToggleTts={handleToggleTts}
          focusToken={focusToken}
          voiceNotice={voiceNotice}
          onDismissVoiceNotice={() => setVoiceNotice(null)}
        />
      </div>
      {ending ? (
        <div className="tb-ending-mask" role="status" aria-live="polite">
          <span className="tb-spin" aria-hidden="true" />
          <p>正在整理并结束访谈…</p>
        </div>
      ) : null}
      {confirmDialog}
    </div>
  )
}
