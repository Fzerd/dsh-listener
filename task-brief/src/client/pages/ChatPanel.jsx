import * as React from 'react'
import { classNames } from './shared.jsx'
import {
  AlertIcon,
  ArrowDownIcon,
  RefreshIcon,
  SparkIcon,
  MicIcon,
} from './Icons.jsx'

const SUGGESTIONS = [
  '我想做一个给运营同学用的数据看板。',
  '交付物是一个能跑起来的网页应用，加一份使用说明。',
  '下周五之前要能上线给客户看。',
]

function MessageAvatar({ role }) {
  return (
    <span className={classNames('tb-msg-avatar', role === 'user' ? 'is-user' : 'is-assistant')} aria-hidden="true">
      {role === 'user' ? '你' : <SparkIcon size={14} />}
    </span>
  )
}

function MessageRow({ message }) {
  const isUser = message.role === 'user'
  const isConclusion = message.kind === 'conclusion'
  return (
    <div
      className={classNames(
        'tb-msg',
        isUser ? 'tb-msg-user' : 'tb-msg-assistant',
        isConclusion && 'tb-msg-conclusion',
        message.kind === 'failed' && 'tb-msg-failed',
      )}
    >
      <MessageAvatar role={message.role} />
      <div className="tb-msg-main">
        {isConclusion ? (
          <div className="tb-msg-tag">
            <SparkIcon size={12} />
            结论草稿
          </div>
        ) : null}
        <div className="tb-msg-bubble">
          <div className="tb-msg-text">{message.text}</div>
          {Array.isArray(message.attachments) && message.attachments.length > 0 ? (
            <div className="tb-msg-attachments">
              {message.attachments.map(name => (
                <span key={name} className="tb-msg-attachment">
                  <MicIcon size={11} />
                  {name}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

function TypingRow() {
  return (
    <div className="tb-msg tb-msg-assistant tb-msg-typing" aria-label="访谈员正在整理">
      <MessageAvatar role="assistant" />
      <div className="tb-msg-main">
        <div className="tb-typing" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

function StreamingRow({ text }) {
  return (
    <div className="tb-msg tb-msg-assistant">
      <MessageAvatar role="assistant" />
      <div className="tb-msg-main">
        <div className="tb-msg-bubble">
          <div className="tb-msg-text">
            {text}
            <span className="tb-caret" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ChatPanel({
  messages,
  streaming,
  thinking,
  sendError,
  phase,
  onRetry,
  onRestart,
  onUseSuggestion,
}) {
  const scrollRef = React.useRef(null)
  const atBottomRef = React.useRef(true)
  const [showJump, setShowJump] = React.useState(false)

  const scrollToBottom = React.useCallback((smooth) => {
    const node = scrollRef.current
    if (!node) return
    try {
      node.scrollTo({ top: node.scrollHeight, behavior: smooth ? 'smooth' : 'auto' })
    } catch (err) {
      node.scrollTop = node.scrollHeight
    }
    atBottomRef.current = true
    setShowJump(false)
  }, [])

  React.useEffect(() => {
    if (atBottomRef.current) scrollToBottom(false)
    else setShowJump(true)
  }, [messages, streaming, thinking, scrollToBottom])

  React.useEffect(() => {
    scrollToBottom(false)
    // 进入访谈时先落到最新一条
  }, [scrollToBottom])

  function handleScroll() {
    const node = scrollRef.current
    if (!node) return
    const distance = node.scrollHeight - node.scrollTop - node.clientHeight
    const nearBottom = distance < 96
    atBottomRef.current = nearBottom
    setShowJump(!nearBottom)
  }

  const showGuide = messages.length <= 1 && !streaming && !thinking

  return (
    <section className="tb-chat" aria-label="对话">
      <div className="tb-col-head">
        <div>
          <span className="tb-col-eyebrow">对话</span>
          <h2 className="tb-col-title">需求访谈</h2>
        </div>
        <span className="tb-chat-hint">{thinking ? '正在整理…' : phase === 'concluding' ? '正在收尾' : '说清背景、对象和交付物'}</span>
      </div>

      <div className="tb-messages tb-scroll" ref={scrollRef} onScroll={handleScroll}>
        {messages.map(message => (
          <MessageRow key={message.id} message={message} />
        ))}
        {thinking ? <TypingRow /> : null}
        {streaming ? <StreamingRow text={streaming} /> : null}

        {showGuide ? (
          <div className="tb-chat-guide">
            <p>不知道怎么开头？可以直接说一句：</p>
            <div className="tb-chat-suggestions">
              {SUGGESTIONS.map(text => (
                <button
                  key={text}
                  type="button"
                  className="tb-suggestion"
                  onClick={() => onUseSuggestion && onUseSuggestion(text)}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {sendError ? (
          <div className="tb-chat-error" role="alert">
            <div className="tb-chat-error-head">
              <AlertIcon size={15} />
              <strong>这条消息没有发出去</strong>
            </div>
            <p>{sendError.message}</p>
            <div className="tb-chat-error-actions">
              {sendError.retryable && typeof onRetry === 'function' ? (
                <button type="button" className="tb-btn tb-btn-primary tb-btn-sm" onClick={onRetry}>
                  <RefreshIcon size={14} />
                  重试
                </button>
              ) : null}
              {sendError.restart && typeof onRestart === 'function' ? (
                <button type="button" className="tb-btn tb-btn-ghost tb-btn-sm" onClick={onRestart}>
                  重新开始访谈
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        {showJump ? (
          <button
            type="button"
            className="tb-jump-bottom"
            onClick={() => scrollToBottom(true)}
            aria-label="回到最新消息"
          >
            <ArrowDownIcon size={15} />
            最新消息
          </button>
        ) : null}
      </div>
    </section>
  )
}
