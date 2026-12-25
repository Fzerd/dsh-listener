import * as React from 'react'
import { classNames, formatBytes, formatClock, MAX_ATTACHMENTS, MAX_ATTACHMENT_CHARS, TEXT_EXTENSIONS } from './shared.jsx'
import {
  AlertIcon,
  FileIcon,
  MicIcon,
  PaperclipIcon,
  PlayIcon,
  SendIcon,
  StopIcon,
  VolumeIcon,
  VolumeOffIcon,
  WaveIcon,
  XIcon,
} from './Icons.jsx'

const ACCEPT = Array.from(TEXT_EXTENSIONS).join(',') + ',text/*'

function Waveform({ level }) {
  const value = Math.max(0, Math.min(1, Number(level) || 0))
  const factors = [0.4, 0.72, 1, 0.66, 0.88, 0.52]
  return (
    <span className="tb-wave" aria-hidden="true">
      {factors.map((factor, index) => (
        <i key={index} style={{ height: `${4 + Math.round(15 * factor * (0.3 + 0.7 * value))}px` }} />
      ))}
    </span>
  )
}

function AttachmentChips({ attachments, onRemove }) {
  if (!attachments || attachments.length === 0) return null
  return (
    <div className="tb-attach-chips">
      {attachments.map(file => {
        const stateLabel = file.status === 'reading'
          ? '读取中…'
          : file.status === 'error'
            ? file.error || '读取失败'
            : file.kind === 'text'
              ? '内容已读取'
              : '仅发送文件名'
        return (
          <span
            key={file.id}
            className={classNames('tb-attach-chip', file.status === 'error' && 'is-error')}
            title={file.truncated ? `文件较长，只读取了前 ${MAX_ATTACHMENT_CHARS} 字符` : stateLabel}
          >
            {file.status === 'reading' ? <span className="tb-spin tb-spin-sm" /> : <FileIcon size={13} />}
            <span className="tb-attach-name">{file.name}</span>
            {file.size ? <span className="tb-attach-size">{formatBytes(file.size)}</span> : null}
            <span className="tb-attach-state">{file.truncated && file.status === 'ready' ? '已截断' : stateLabel}</span>
            <button
              type="button"
              className="tb-attach-remove"
              onClick={() => onRemove(file.id)}
              aria-label={`移除附件 ${file.name}`}
            >
              <XIcon size={12} />
            </button>
          </span>
        )
      })}
    </div>
  )
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = String(reader.result || '')
      const comma = result.indexOf(',')
      resolve(comma >= 0 ? result.slice(comma + 1) : result)
    }
    reader.onerror = () => reject(reader.error || new Error('读取文件失败'))
    reader.readAsDataURL(file)
  })
}

function voiceErrorText(error) {
  return error && typeof error.message === 'string' && error.message ? error.message : '操作失败，请稍后重试'
}

function VoiceManagerDialog({
  voices,
  selectedVoiceId,
  replyMode,
  fastAvailable,
  hqAvailable,
  previewStatus,
  previewingId,
  previewText,
  ttsEnabled,
  voiceActions,
  onClose,
  onNotice,
}) {
  const [label, setLabel] = React.useState('')
  const [mode, setMode] = React.useState('design')
  const [instruct, setInstruct] = React.useState('')
  const [refText, setRefText] = React.useState('')
  const [refAudio, setRefAudio] = React.useState(null)
  const [busy, setBusy] = React.useState(false)
  const [modeBusy, setModeBusy] = React.useState(false)
  const [error, setError] = React.useState('')
  const [status, setStatus] = React.useState('')
  const previewMap = previewStatus && typeof previewStatus === 'object' ? previewStatus : {}
  const selectedVoice = voices.find(voice => voice.id === selectedVoiceId) || null
  const selectedVoiceLabel = selectedVoice ? selectedVoice.label : ''
  const shownPreviewText = typeof previewText === 'string' && previewText.length > 0
    ? previewText
    : '你好，我是你的任务布置助手，咱们先聊任务吧。'

  React.useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape' && !busy && !modeBusy) onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [busy, modeBusy, onClose])

  async function handleModeChange(nextMode) {
    if (nextMode === replyMode || modeBusy) return
    if (!voiceActions || typeof voiceActions.setTtsReplyMode !== 'function') {
      setError('语音模式服务不可用，请确认插件已加载')
      return
    }
    setModeBusy(true)
    setError('')
    setStatus(nextMode === 'fast' ? '正在切换到快速回复…' : '正在切换到高质感回复…')
    try {
      await voiceActions.setTtsReplyMode(nextMode)
      if (typeof voiceActions.enableTts === 'function') voiceActions.enableTts()
      const label = nextMode === 'fast'
        ? '已切换为快速回复：约 1 秒出声'
        : `已切换为高质感回复：使用「${selectedVoiceLabel || '当前音色'}」，约 20–45 秒后台合成`
      setStatus(label)
      if (typeof onNotice === 'function') onNotice(nextMode === 'fast' ? 'AI 回复语音：快速模式' : 'AI 回复语音：高质感模式')
    } catch (err) {
      setStatus('')
      setError(voiceErrorText(err))
    } finally {
      setModeBusy(false)
    }
  }

  async function handlePreview(voiceId, voiceLabel) {
    if (!voiceActions || typeof voiceActions.previewVoice !== 'function') {
      setError('试听服务不可用，请确认插件已加载')
      return
    }
    setError('')
    setStatus(`正在准备「${voiceLabel}」的试听…（首次会先生成音色数据，约 20–45 秒）`)
    try {
      const result = await voiceActions.previewVoice(voiceId)
      if (result && result.cancelled) {
        setStatus('')
        return
      }
      if (result && result.ok) {
        setStatus(`正在试听「${voiceLabel}」`)
      } else {
        setStatus('')
        setError((result && result.error) || '试听生成失败，请稍后重试')
      }
    } catch (err) {
      setStatus('')
      setError(voiceErrorText(err))
    }
  }

  async function handleSelect(voiceId, voiceLabel) {
    if (!voiceActions || typeof voiceActions.setTtsVoice !== 'function') {
      setError('音色服务不可用，请确认插件已加载')
      return
    }
    setBusy(true)
    setError('')
    setStatus(`正在切换到「${voiceLabel}」…`)
    try {
      await voiceActions.setTtsVoice(voiceId)
      if (typeof voiceActions.enableTts === 'function') voiceActions.enableTts()
      setStatus(`已切换为「${voiceLabel}」，回复将使用该音色（高质感模式）`)
      if (typeof onNotice === 'function') onNotice(`AI 回复音色：${voiceLabel}`)
    } catch (err) {
      setStatus('')
      setError(voiceErrorText(err))
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete(voiceId, voiceLabel) {
    if (typeof window !== 'undefined' && typeof window.confirm === 'function'
      && !window.confirm(`删除自定义音色「${voiceLabel}」？`)) return
    if (!voiceActions || typeof voiceActions.deleteTtsVoice !== 'function') return
    setBusy(true)
    setError('')
    setStatus(`正在删除「${voiceLabel}」…`)
    try {
      await voiceActions.deleteTtsVoice(voiceId)
      setStatus(`已删除「${voiceLabel}」`)
    } catch (err) {
      setStatus('')
      setError(voiceErrorText(err))
    } finally {
      setBusy(false)
    }
  }

  async function handleAudioFile(event) {
    const file = event.target.files && event.target.files[0]
    event.target.value = ''
    if (!file) return
    if (!/\.wav$/i.test(file.name) && file.type !== 'audio/wav' && file.type !== 'audio/x-wav') {
      setError('请上传 WAV 格式的参考音频（16bit PCM）')
      return
    }
    if (file.size > 16 * 1024 * 1024) {
      setError('参考音频不能超过 16MB')
      return
    }
    try {
      const base64 = await readFileAsBase64(file)
      setRefAudio({ name: file.name, size: file.size, base64 })
      setError('')
    } catch (err) {
      setError('读取参考音频失败，请重试')
    }
  }

  async function handleSave() {
    if (!voiceActions || typeof voiceActions.saveTtsVoice !== 'function') {
      setError('音色服务不可用，请确认插件已加载')
      return
    }
    const trimmedLabel = label.trim()
    if (!trimmedLabel) {
      setError('请填写音色名称')
      return
    }
    const payload = { label: trimmedLabel, mode }
    if (mode === 'design') {
      if (!instruct.trim()) {
        setError('请填写音色属性')
        return
      }
      payload.instruct = instruct.trim()
    } else {
      if (!refAudio) {
        setError('请上传参考音频')
        return
      }
      payload.refAudioBase64 = refAudio.base64
      if (refText.trim()) payload.refText = refText.trim()
    }
    setBusy(true)
    setError('')
    setStatus('正在生成固定音色数据（首次加载模型较慢，CPU 上可能需要数分钟）…')
    try {
      const data = await voiceActions.saveTtsVoice(payload)
      const savedId = data && typeof data.savedVoiceId === 'string' ? data.savedVoiceId : ''
      if (savedId && typeof voiceActions.enableTts === 'function') voiceActions.enableTts()
      if (savedId && typeof voiceActions.setTtsVoice === 'function' && data.selectedVoiceId !== savedId) {
        try {
          await voiceActions.setTtsVoice(savedId)
        } catch (err) {
          setError(`音色已保存，但切换失败：${voiceErrorText(err)}`)
        }
      }
      if (savedId && typeof voiceActions.previewVoice === 'function') {
        // 保存后自动生成并播放试听，让用户马上听到新音色。
        void voiceActions.previewVoice(savedId)
      }
      setLabel('')
      setInstruct('')
      setRefText('')
      setRefAudio(null)
      setStatus(`已保存「${trimmedLabel}」并设为 AI 回复音色（高质感模式），正在生成试听…`)
      if (typeof onNotice === 'function') onNotice(`AI 回复音色：${trimmedLabel}`)
    } catch (err) {
      setStatus('')
      setError(voiceErrorText(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="tb-modal tb-voice-modal"
      role="presentation"
      onMouseDown={event => {
        if (event.target === event.currentTarget && !busy) onClose()
      }}
    >
      <div className="tb-dialog tb-voice-dialog" role="dialog" aria-modal="true" aria-labelledby="tb-voice-title">
        <button type="button" className="tb-dialog-close" aria-label="关闭" onClick={() => { if (!busy) onClose() }}>
          <XIcon size={12} />
        </button>
        <h2 className="tb-dialog-title" id="tb-voice-title">AI 回复音色</h2>
        <p className="tb-dialog-text">
          点任意音色即可试听（示例文案：「{shownPreviewText}」）。默认快速回复约 1 秒出声；选高质感回复或点「使用」某个音色后，回复会用该音色在后台合成，约 20–45 秒。
        </p>

        {fastAvailable || hqAvailable ? (
          <div className="tb-voice-modes" role="radiogroup" aria-label="回复语音模式">
            <button
              type="button"
              role="radio"
              aria-checked={replyMode === 'fast'}
              className={classNames('tb-voice-mode', replyMode === 'fast' && 'is-active')}
              onClick={() => handleModeChange('fast')}
              disabled={!fastAvailable || busy || modeBusy}
              title={fastAvailable ? '轻量语音，约 1 秒出声' : '本机快速语音不可用'}
            >
              <span className="tb-voice-mode-head">
                <span className="tb-voice-mode-title">快速回复</span>
                <span className="tb-voice-mode-tag">推荐</span>
                {replyMode === 'fast' ? <span className="tb-voice-mode-check">使用中</span> : null}
              </span>
              <span className="tb-voice-mode-desc">轻量语音，约 1 秒出声；音色固定为本机中文女声。</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={replyMode === 'hq'}
              className={classNames('tb-voice-mode', replyMode === 'hq' && 'is-active')}
              onClick={() => handleModeChange('hq')}
              disabled={!hqAvailable || busy || modeBusy}
              title={hqAvailable ? '使用选中的音色，后台合成，约 20–45 秒' : 'OmniVoice 语音后端不可用'}
            >
              <span className="tb-voice-mode-head">
                <span className="tb-voice-mode-title">高质感回复</span>
                {replyMode === 'hq' ? <span className="tb-voice-mode-check">使用中</span> : null}
              </span>
              <span className="tb-voice-mode-desc">使用下方选中的音色（含自定义设计/克隆），后台合成，约 20–45 秒；期间文字先到。</span>
            </button>
          </div>
        ) : null}

        <div className="tb-voice-list">
          {voices.length === 0 ? <p className="tb-voice-hint">暂无可用音色。</p> : null}
          {voices.map(voice => {
            const selected = voice.id === selectedVoiceId
            const previewState = previewMap[voice.id] || ''
            const previewing = previewingId === voice.id || previewState === 'pending' || previewState === 'running'
            const previewReady = previewState === 'ready' || voice.previewReady === true
            const kindLabel = voice.mode === 'design'
              ? (voice.instruct || '声线设计')
              : voice.mode === 'clone'
                ? `声线克隆${voice.description ? ` · ${voice.description}` : ''}`
                : voice.mode === 'auto'
                  ? '自动声线'
                  : '默认声线'
            return (
              <div key={voice.id} className={classNames('tb-voice-item', selected && 'is-selected', previewing && 'is-previewing')}>
                <button
                  type="button"
                  className="tb-voice-play"
                  onClick={() => handlePreview(voice.id, voice.label)}
                  disabled={busy || modeBusy}
                  aria-label={`试听「${voice.label}」`}
                  title={previewReady ? '试听这个音色' : '首先生成试听样本并播放'}
                >
                  {previewing ? <span className="tb-spin tb-spin-sm" /> : <PlayIcon size={13} />}
                </button>
                <button
                  type="button"
                  className="tb-voice-item-main tb-voice-item-play"
                  onClick={() => handlePreview(voice.id, voice.label)}
                  disabled={busy || modeBusy}
                  aria-label={`试听「${voice.label}」`}
                >
                  <span className="tb-voice-item-label">{voice.label}</span>
                  <span className="tb-voice-item-meta">
                    {kindLabel}{voice.builtin ? ' · 内置' : ''}{voice.ready === false ? ' · 首次使用时准备' : ''}{previewing ? ' · 生成试听中…' : ''}
                  </span>
                </button>
                <div className="tb-voice-item-actions">
                  {selected ? (
                    <span className="tb-voice-item-current">使用中</span>
                  ) : (
                    <button
                      type="button"
                      className="tb-mini-btn"
                      disabled={busy || modeBusy}
                      onClick={() => handleSelect(voice.id, voice.label)}
                    >
                      使用
                    </button>
                  )}
                  {voice.builtin ? null : (
                    <button
                      type="button"
                      className="tb-mini-btn is-danger"
                      disabled={busy || modeBusy}
                      onClick={() => handleDelete(voice.id, voice.label)}
                    >
                      删除
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        {ttsEnabled === false ? (
          <p className="tb-voice-hint">语音朗读当前是关闭的：点任意音色试听不会开启回复朗读；点「使用」或「保存音色」会自动打开朗读。</p>
        ) : null}

        <div className="tb-voice-form">
          <h3 className="tb-voice-form-title">添加自定义音色</h3>
          <label className="tb-field">
            <span>音色名称</span>
            <input
              value={label}
              maxLength={24}
              onChange={event => setLabel(event.target.value)}
              placeholder="例如：我的播报女声"
              disabled={busy}
            />
          </label>
          <div className="tb-voice-mode-switch" role="tablist" aria-label="音色创建方式">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'design'}
              className={classNames('tb-mode-btn', mode === 'design' && 'is-active')}
              onClick={() => { setMode('design'); setError('') }}
              disabled={busy}
            >
              声线设计
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'clone'}
              className={classNames('tb-mode-btn', mode === 'clone' && 'is-active')}
              onClick={() => { setMode('clone'); setError('') }}
              disabled={busy}
            >
              声线克隆
            </button>
          </div>
          {mode === 'design' ? (
            <>
              <label className="tb-field">
                <span>音色属性</span>
                <input
                  value={instruct}
                  onChange={event => setInstruct(event.target.value)}
                  placeholder="例如：女，青年，中音调"
                  disabled={busy}
                />
              </label>
              <p className="tb-voice-hint">
                用逗号组合：性别（男/女）、年龄（儿童/少年/青年/中年/老年）、音调（极低音调/低音调/中音调/高音调/极高音调）、耳语、中文方言（四川话/东北话等）或英文口音，可只填一部分。
              </p>
            </>
          ) : (
            <>
              <label className="tb-field">
                <span>参考音频（WAV，16bit PCM，2–30 秒）</span>
                <input
                  type="file"
                  accept=".wav,audio/wav"
                  onChange={handleAudioFile}
                  disabled={busy}
                />
              </label>
              {refAudio ? (
                <p className="tb-voice-hint">已选择：{refAudio.name}（{formatBytes(refAudio.size)}）</p>
              ) : null}
              <label className="tb-field">
                <span>参考文本（可留空，自动识别）</span>
                <textarea
                  rows={2}
                  value={refText}
                  onChange={event => setRefText(event.target.value)}
                  placeholder="参考音频里说的话，留空会自动语音识别"
                  disabled={busy}
                />
              </label>
              <p className="tb-voice-hint">
                建议选一段 3–10 秒的清晰单人说话录音，克隆后 AI 回复会使用这个声线。
              </p>
            </>
          )}
          {error ? <p className="tb-voice-error" role="alert">{error}</p> : null}
          {status ? (
            <p className="tb-voice-status" role="status">
              {busy ? <span className="tb-spin tb-spin-sm" /> : null}
              {status}
            </p>
          ) : null}
          <div className="tb-dialog-actions">
            <button type="button" className="tb-btn" onClick={onClose} disabled={busy}>关闭</button>
            <button
              type="button"
              className="tb-btn tb-btn-primary"
              onClick={handleSave}
              disabled={busy}
            >
              {busy ? '处理中…' : '保存音色'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function VoiceStrip({ voiceState, voiceNotice, onDismissNotice, onMicToggle }) {
  const state = voiceState || {}
  const preparation = state.preparation || null
  const preparing = state.readiness === 'preparing' || (preparation && preparation.phase && preparation.phase !== 'ready' && preparation.phase !== 'error')
  const listening = Boolean(state.listening)
  const transcribing = Boolean(state.transcribing)

  if (listening) {
    return (
      <div className="tb-voice-strip is-listening" role="status" aria-live="polite">
        <span className="tb-voice-dot" />
        <span className="tb-voice-label">正在听…</span>
        <span className="tb-voice-timer" aria-label="录音时长">
          {formatClock(state.recordingElapsedMs)} / {formatClock(state.maxRecordingMs)}
        </span>
        <Waveform level={state.level} />
        <span className="tb-voice-interim">
          {state.interimText || `说完点一下麦克风结束，识别结果会直接发送（最长 ${formatClock(state.maxRecordingMs)}）`}
        </span>
        <button type="button" className="tb-voice-stop" onClick={onMicToggle}>
          <StopIcon size={11} />
          结束录音
        </button>
      </div>
    )
  }

  if (transcribing) {
    const recorded = Number(state.lastRecordingMs) || 0
    const waited = Number(state.transcribingElapsedMs) || 0
    return (
      <div className="tb-voice-strip is-transcribing" role="status" aria-live="polite">
        <span className="tb-spin tb-spin-sm" />
        <span className="tb-voice-label">正在识别语音…</span>
        <span className="tb-voice-timer" aria-label="录音时长">
          录音 {formatClock(recorded)}
        </span>
        <span className="tb-voice-detail">
          已等待 {formatClock(waited)}；长录音需要几十秒，识别完会自动发送，请稍候
        </span>
      </div>
    )
  }

  if (preparing) {
    const completed = Number(preparation && preparation.completedBytes)
    const total = Number(preparation && preparation.totalBytes)
    const percent = total > 0 && Number.isFinite(completed) ? Math.max(2, Math.min(100, Math.round((completed / total) * 100))) : null
    const detail = preparation && typeof preparation.message === 'string' && preparation.message
      ? preparation.message
      : total > 0 && Number.isFinite(completed)
        ? `${formatBytes(completed)} / ${formatBytes(total)}`
        : '首次使用需要下载语音识别模型，请稍候'
    return (
      <div className="tb-voice-strip is-preparing" role="status" aria-live="polite">
        <span className="tb-spin tb-spin-sm" />
        <span className="tb-voice-label">正在准备语音</span>
        <span className="tb-voice-progress" aria-hidden="true">
          <span style={{ width: `${percent == null ? 18 : percent}%` }} />
        </span>
        <span className="tb-voice-detail">{detail}</span>
      </div>
    )
  }

  if (voiceNotice) {
    return (
      <div className="tb-voice-strip is-error" role="alert">
        <AlertIcon size={14} />
        <span className="tb-voice-interim">{voiceNotice}</span>
        <button type="button" className="tb-voice-dismiss" onClick={onDismissNotice} aria-label="关闭提示">
          <XIcon size={12} />
        </button>
      </div>
    )
  }

  if (state.speaking) {
    return (
      <div className="tb-voice-strip is-speaking" role="status">
        <VolumeIcon size={14} />
        <span className="tb-voice-label">正在朗读回复</span>
        <span className="tb-voice-detail">再次点击朗读按钮可以停止</span>
      </div>
    )
  }

  if (state.ttsSynthesizing) {
    return (
      <div className="tb-voice-strip is-synthesizing" role="status" aria-live="polite">
        <span className="tb-spin tb-spin-sm" />
        <span className="tb-voice-label">正在合成高质感语音…</span>
        <span className="tb-voice-detail">约 20–45 秒，文字回复可以先看；点朗读按钮可取消</span>
      </div>
    )
  }

  return null
}

export default function Composer({
  value,
  onChange,
  onSend,
  busy,
  canSend,
  attachments,
  readingAttachments,
  onAddFiles,
  onRemoveAttachment,
  voiceState,
  voiceActions,
  onMicToggle,
  micBusy,
  onToggleTts,
  focusToken,
  voiceNotice,
  onDismissVoiceNotice,
}) {
  const textareaRef = React.useRef(null)
  const fileInputRef = React.useRef(null)
  const composingRef = React.useRef(false)
  const [localNotice, setLocalNotice] = React.useState('')
  const [voiceDialogOpen, setVoiceDialogOpen] = React.useState(false)
  const [voiceSwitching, setVoiceSwitching] = React.useState(false)

  const state = voiceState || {}
  const readiness = state.readiness || 'unavailable'
  const listening = Boolean(state.listening)
  const transcribing = Boolean(state.transcribing)
  const ttsSupported = Boolean(state.ttsSupported)
  const ttsEnabled = Boolean(state.ttsEnabled)
  const speaking = Boolean(state.speaking)
  const ttsSynthesizing = Boolean(state.ttsSynthesizing)
  const voiceProvider = typeof state.ttsProvider === 'string' ? state.ttsProvider : ''
  const replyMode = typeof state.ttsReplyMode === 'string' ? state.ttsReplyMode : ''
  const fastAvailable = Boolean(state.ttsFastAvailable)
  const hqAvailable = Boolean(state.ttsHqAvailable)
  const voices = Array.isArray(state.ttsVoices) ? state.ttsVoices : []
  const selectedVoiceId = typeof state.ttsVoiceId === 'string' ? state.ttsVoiceId : ''
  const previewStatus = state.ttsPreviewStatus && typeof state.ttsPreviewStatus === 'object' ? state.ttsPreviewStatus : {}
  const previewingId = typeof state.ttsPreviewingId === 'string' ? state.ttsPreviewingId : ''
  const previewText = typeof state.ttsPreviewText === 'string' ? state.ttsPreviewText : ''
  const showVoiceSelector = voices.length > 0

  React.useEffect(() => {
    if (!textareaRef.current) return
    const node = textareaRef.current
    node.style.height = 'auto'
    node.style.height = `${Math.min(node.scrollHeight, 168)}px`
  }, [value])

  React.useEffect(() => {
    if (focusToken > 0 && textareaRef.current) textareaRef.current.focus()
  }, [focusToken])

  const micDisabled = micBusy
    || busy
    || !state.supported
    || readiness === 'unavailable'
    || readiness === 'checking'
    || readiness === 'preparing'
  const micReason = (() => {
    if (transcribing) return '正在识别刚才的录音；点击麦克风可取消识别'
    if (!state.supported || readiness === 'unavailable') return '当前环境不支持语音输入，可以直接打字'
    if (readiness === 'checking') return '正在检查语音能力…'
    if (readiness === 'preparing') return '正在准备语音模型，请稍候'
    if (busy) return '等这段回复结束后再说话'
    if (readiness === 'needs-setup') return '点击麦克风准备语音识别'
    if (readiness === 'error') return '语音准备失败，点击麦克风重试'
    if (listening) return '点击结束录音，识别结果会直接发送'
    return '点击麦克风直接说话，识别结果会作为一条消息发送'
  })()

  const hint = (() => {
    if (voiceNotice) return voiceNotice
    if (localNotice) return localNotice
    if (listening) return `正在录音，说完点击麦克风结束；到 ${formatClock(state.maxRecordingMs)} 会自动结束并发送`
    if (transcribing) {
      const recorded = Number(state.lastRecordingMs) || 0
      const estimate = Math.max(2, Math.ceil((recorded / 1000) * 0.15 + 2))
      return `正在识别 ${formatClock(recorded)} 的语音，大约需要 ${estimate} 秒（已等待 ${formatClock(state.transcribingElapsedMs)}），识别完自动发送；点麦克风可取消`
    }
    if (readiness === 'needs-setup') return '语音识别尚未准备，点击麦克风完成准备；也可以直接打字'
    if (readiness === 'preparing') return '正在准备语音识别模型'
    if (readiness === 'unavailable') return '当前环境不支持语音输入，直接打字即可'
    if (busy) return '正在回复中，可以继续打字，发送会在回复结束后可用'
    return '点麦克风直接说话，识别结果会作为一条消息发送'
  })()

  function openFilePicker() {
    setLocalNotice('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
      fileInputRef.current.click()
    }
  }

  function handleFiles(event) {
    const files = event.target.files
    if (files && files.length > 0 && typeof onAddFiles === 'function') onAddFiles(files)
    event.target.value = ''
  }

  function handleKeyDown(event) {
    if (event.key !== 'Enter' || event.shiftKey) return
    const native = event.nativeEvent
    if (composingRef.current || (native && (native.isComposing || event.keyCode === 229))) return
    event.preventDefault()
    if (canSend && !busy) onSend()
  }

  function handleCompositionStart() {
    composingRef.current = true
  }

  function handleCompositionEnd() {
    composingRef.current = false
  }

  async function handleVoiceChange(event) {
    const voiceId = event.target.value
    if (!voiceActions || typeof voiceActions.setTtsVoice !== 'function') return
    const voice = voices.find(item => item.id === voiceId)
    setLocalNotice('')
    if (!voice) return
    setVoiceSwitching(true)
    setLocalNotice(`正在切换 AI 回复音色：${voice.label}…`)
    try {
      await voiceActions.setTtsVoice(voiceId)
      setLocalNotice(`AI 回复音色：${voice.label}`)
    } catch (err) {
      setLocalNotice(`切换音色失败：${voiceErrorText(err)}`)
    } finally {
      setVoiceSwitching(false)
    }
  }

  const sendDisabled = !canSend || busy
  const attachmentLimitReached = attachments && attachments.length >= MAX_ATTACHMENTS

  return (
    <>
    <div className="tb-composer">
      <AttachmentChips attachments={attachments} onRemove={onRemoveAttachment} />

      <VoiceStrip
        voiceState={voiceState}
        voiceNotice={voiceNotice || localNotice}
        onDismissNotice={() => {
          setLocalNotice('')
          if (typeof onDismissVoiceNotice === 'function') onDismissVoiceNotice()
        }}
        onMicToggle={onMicToggle}
      />

      <div className={classNames('tb-inputbar', listening && 'is-listening')}>
        <button
          type="button"
          className={classNames(
            'tb-mic',
            listening && 'is-listening',
            transcribing && 'is-transcribing',
            readiness === 'preparing' && 'is-preparing',
            (readiness === 'needs-setup' || readiness === 'error') && 'needs-setup',
          )}
          onClick={() => {
            setLocalNotice('')
            if (typeof onMicToggle === 'function') onMicToggle()
          }}
          disabled={micDisabled}
          aria-label={listening ? '结束录音' : transcribing ? '取消语音识别' : micReason}
          aria-pressed={listening ? 'true' : 'false'}
          title={micReason}
        >
          {micBusy || readiness === 'preparing' ? (
            <span className="tb-spin tb-spin-sm" />
          ) : listening || transcribing ? (
            <StopIcon size={18} />
          ) : (
            <MicIcon size={19} />
          )}
          {listening ? <span className="tb-mic-pulse" aria-hidden="true" /> : null}
        </button>

        <div className="tb-inputbox">
          <textarea
            ref={textareaRef}
            className="tb-textarea"
            rows={1}
            value={value}
            placeholder={
              listening
                ? '正在听，也可以打字补充…'
                : transcribing
                  ? '正在识别语音，识别完会自动发送…'
                  : '说说这次任务的情况，Enter 发送，Shift+Enter 换行'
            }
            onChange={event => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            aria-label="访谈输入框"
          />
          <div className="tb-input-tools">
            <button
              type="button"
              className="tb-tool-btn"
              onClick={openFilePicker}
              disabled={attachmentLimitReached}
              title={attachmentLimitReached ? `最多添加 ${MAX_ATTACHMENTS} 个附件` : '添加附件（文本文件会读取内容一并发给访谈员）'}
              aria-label="添加附件"
            >
              <PaperclipIcon size={16} />
            </button>
            {ttsSupported ? (
              <button
                type="button"
                className={classNames('tb-tool-btn', ttsEnabled && 'is-on', (speaking || ttsSynthesizing) && 'is-speaking')}
                onClick={onToggleTts}
                title={speaking ? '停止朗读' : ttsSynthesizing ? '正在合成语音，点击取消' : ttsEnabled ? '关闭语音朗读' : '开启语音朗读'}
                aria-label={speaking ? '停止朗读' : ttsSynthesizing ? '正在合成语音' : ttsEnabled ? '关闭语音朗读' : '开启语音朗读'}
                aria-pressed={ttsEnabled ? 'true' : 'false'}
              >
                {ttsEnabled ? (ttsSynthesizing ? <span className="tb-spin tb-spin-sm" /> : <VolumeIcon size={16} />) : <VolumeOffIcon size={16} />}
              </button>
            ) : null}
            {showVoiceSelector ? (
              <>
                <select
                  className="tb-voice-select"
                  value={selectedVoiceId}
                  onChange={handleVoiceChange}
                  disabled={voiceSwitching}
                  title="选择 AI 回复音色"
                  aria-label="AI 回复音色"
                >
                  {voices.map(voice => (
                    <option key={voice.id} value={voice.id}>{voice.label}</option>
                  ))}
                </select>
                <button
                  type="button"
                  className="tb-tool-btn tb-tool-text"
                  onClick={() => {
                    setLocalNotice('')
                    setVoiceDialogOpen(true)
                  }}
                  title="管理 AI 回复音色"
                  aria-label="管理 AI 回复音色"
                >
                  音色
                </button>
              </>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          className={classNames('tb-send', canSend && !busy && 'is-ready')}
          onClick={() => {
            if (!sendDisabled) onSend()
          }}
          disabled={sendDisabled}
          aria-label={busy ? '正在回复' : readingAttachments ? '正在读取附件' : '发送'}
          title={busy ? '等回复结束再发送' : readingAttachments ? '正在读取附件内容' : '发送（Enter）'}
        >
          {busy ? <span className="tb-spin tb-spin-sm" /> : <SendIcon size={17} />}
        </button>
      </div>

      <div className="tb-composer-foot">
        <span className={classNames('tb-composer-hint', (voiceNotice || localNotice) && 'is-notice')}>
          {waveIconIf(listening)}
          {hint}
        </span>
        <span className="tb-composer-keys">
          {readingAttachments ? '正在读取附件…' : attachments && attachments.length > 0 ? `已添加 ${attachments.length} 个附件` : 'Enter 发送 · Shift+Enter 换行'}
        </span>
      </div>
      <p className="tb-privacy-note">
        访谈内容与文本附件会发送给模型，并按 6 小时过期暂存在本机（~/.dsh/task-interview）；其他附件只发送文件名。不需要的信息请不要添加。
      </p>

      <input
        ref={fileInputRef}
        type="file"
        className="tb-file-input"
        accept={ACCEPT}
        multiple
        onChange={handleFiles}
        tabIndex={-1}
        aria-hidden="true"
      />
    </div>
    {voiceDialogOpen ? (
      <VoiceManagerDialog
        voices={voices}
        selectedVoiceId={selectedVoiceId}
        replyMode={replyMode}
        fastAvailable={fastAvailable}
        hqAvailable={hqAvailable}
        previewStatus={previewStatus}
        previewingId={previewingId}
        previewText={previewText}
        ttsEnabled={ttsEnabled}
        voiceActions={voiceActions}
        onClose={() => setVoiceDialogOpen(false)}
        onNotice={message => setLocalNotice(message)}
      />
    ) : null}
    </>
  )
}

function waveIconIf(listening) {
  if (!listening) return null
  return <WaveIcon size={13} className="tb-composer-wave" />
}
