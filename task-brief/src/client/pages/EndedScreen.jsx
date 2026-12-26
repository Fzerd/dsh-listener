import * as React from 'react'
import { BRIEF_SECTIONS, classNames, formatDateTime, formatDuration, hasContent } from './shared.jsx'
import {
  AlertIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  DownloadIcon,
  FileIcon,
  PlayIcon,
  RefreshIcon,
  SparkIcon,
} from './Icons.jsx'

function DocSection({ section, index, value }) {
  const filled = hasContent(value)
  return (
    <section className={classNames('tb-doc-sec', !filled && 'is-empty')}>
      <h2 className="tb-doc-sec-title">
        <span className="tb-doc-sec-index">{String(index + 1).padStart(2, '0')}</span>
        {section.label}
      </h2>
      {filled ? (
        Array.isArray(value) ? (
          <ul className="tb-doc-list">
            {value.map((item, itemIndex) => (
              <li key={`${itemIndex}-${item.slice(0, 12)}`}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="tb-doc-text">{value}</p>
        )
      ) : (
        <p className="tb-doc-empty">本次访谈未涉及，可以继续聊补充。</p>
      )}
    </section>
  )
}

/** 轻量 Markdown 渲染：标题/列表/段落，够展示生成的完整需求文档。 */
function DocumentBody({ text }) {
  const lines = String(text || '').split(/\r?\n/)
  const nodes = []
  let bullets = null
  let key = 0
  const flush = () => {
    if (bullets !== null) {
      nodes.push(
        <ul className="tb-doc-full-list" key={`ul-${key++}`}>
          {bullets.map((item, index) => (
            <li key={`${index}-${item.slice(0, 10)}`}>{item}</li>
          ))}
        </ul>,
      )
      bullets = null
    }
  }
  for (const raw of lines) {
    const line = raw.trimEnd()
    const trimmed = line.trim()
    if (trimmed.length === 0) {
      flush()
      continue
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(trimmed)
    if (heading) {
      flush()
      const level = heading[1].length
      const label = heading[2]
      const Tag = level <= 2 ? 'h3' : 'h4'
      nodes.push(
        <Tag className={level <= 2 ? 'tb-doc-full-h' : 'tb-doc-full-h4'} key={`h-${key++}`}>
          {label}
        </Tag>,
      )
    } else if (/^[-*]\s+/.test(trimmed)) {
      if (bullets === null) bullets = []
      bullets.push(trimmed.replace(/^[-*]\s+/, ''))
    } else if (/^\d+[.)]\s+/.test(trimmed)) {
      flush()
      nodes.push(
        <p className="tb-doc-full-num" key={`n-${key++}`}>
          {trimmed}
        </p>,
      )
    } else {
      flush()
      nodes.push(
        <p className="tb-doc-full-p" key={`p-${key++}`}>
          {trimmed}
        </p>,
      )
    }
  }
  flush()
  return <div className="tb-doc-full-body">{nodes}</div>
}

export default function EndedScreen({
  data,
  executeState,
  notice,
  embedded = false,
  starting = false,
  onExport,
  onExecute,
  onContinue,
  onNextRound,
  onRestart,
  docState,
  onRetryDocument,
}) {
  const brief = (data && data.brief) || {}
  const transcript = Array.isArray(data && data.transcript) ? data.transcript : []
  const nextActions = Array.isArray(brief.nextActions) ? brief.nextActions : []
  const filledCount = BRIEF_SECTIONS.filter(section => hasContent(brief[section.key])).length
  const executeStatus = (executeState && executeState.status) || 'idle'
  const executing = executeStatus === 'running'
  const documentState = docState || { status: 'idle', text: '', error: null }
  const documentText = documentState.status === 'ready'
    ? documentState.text
    : documentState.status === 'loading'
      ? documentState.text
      : (data && typeof data.document === 'string' ? data.document : '')
  const documentLoading = documentState.status === 'loading'
  const documentError = documentState.status === 'error' ? documentState.error : null
  const documentReady = documentState.status === 'ready' && documentText.trim().length > 0

  return (
    <div className="tb-ended">
      <div className="tb-ended-inner">
        <header className="tb-ended-head">
          <span className="tb-eyebrow">
            <CheckCircleIcon size={14} />
            {embedded ? '本轮调整已整理 · 需求文档' : '访谈已结束 · 需求文档'}
          </span>
          <h1 className="tb-doc-title">{brief.title || '需求文档'}</h1>
          <p className="tb-doc-meta">
            <span>
              <ClockIcon size={13} />
              整理于 {formatDateTime(data && data.endedAt) || '刚刚'}
            </span>
            <span>共 {transcript.length} 条对话</span>
            <span>计划时长 {formatDuration(data && data.durationMs)}</span>
            <span>{filledCount}/{BRIEF_SECTIONS.length} 项信息已整理</span>
          </p>
          {brief.summary ? <p className="tb-doc-lead">{brief.summary}</p> : null}
        </header>

        <section className="tb-doc-full" aria-label="完整需求文档">
          <div className="tb-doc-full-head">
            <h2 className="tb-doc-full-title">完整需求文档</h2>
            <span className="tb-doc-full-state">
              {documentLoading ? (
                <>
                  <span className="tb-spin tb-spin-sm" /> 正在生成…
                </>
              ) : documentState.status === 'ready' || documentText ? (
                embedded ? '已生成 · 导出与发送都用这一份' : '已生成 · 导出与执行都用这一份'
              ) : (
                '未生成'
              )}
            </span>
          </div>
          {documentError ? (
            <div className="tb-doc-full-error" role="alert">
              <AlertIcon size={15} />
              <span>{documentError}</span>
              {typeof onRetryDocument === 'function' ? (
                <button type="button" className="tb-alert-retry" onClick={onRetryDocument}>
                  <RefreshIcon size={13} />
                  重试
                </button>
              ) : null}
            </div>
          ) : null}
          {documentText ? (
            <DocumentBody text={documentText} />
          ) : documentLoading ? (
            <p className="tb-doc-full-waiting">正在根据整段访谈整理完整需求文档，大约需要十几秒…</p>
          ) : null}
          <p className="tb-doc-full-note">
            {embedded
              ? '下面是这一轮访谈实时整理的条目，发送前可以快速核对。'
              : '下面是访谈过程中实时整理的条目快照，方便快速核对。'}
          </p>
        </section>

        <article className="tb-doc">
          {BRIEF_SECTIONS.filter(section => section.key !== 'summary').map((section, index) => (
            <DocSection
              key={section.key}
              section={section}
              index={section.key === 'title' ? 0 : index}
              value={brief[section.key]}
            />
          ))}

          {nextActions.length > 0 ? (
            <section className="tb-doc-sec tb-doc-next">
              <h2 className="tb-doc-sec-title">
                <span className="tb-doc-sec-index">
                  <SparkIcon size={13} />
                </span>
                建议执行项
              </h2>
              <ol className="tb-doc-ordered">
                {nextActions.map((item, index) => (
                  <li key={`${index}-${item.slice(0, 12)}`}>{item}</li>
                ))}
              </ol>
            </section>
          ) : null}
        </article>

        <details className="tb-transcript">
          <summary>
            <FileIcon size={14} />
            查看完整对话记录（{transcript.length} 条）
          </summary>
          <div className="tb-transcript-body tb-scroll">
            {transcript.length === 0 ? (
              <p className="tb-transcript-empty">这次访谈没有留下对话记录。</p>
            ) : (
              transcript.map((message, index) => (
                <div
                  key={message.id || index}
                  className={classNames('tb-transcript-row', message.role === 'user' ? 'is-user' : 'is-assistant')}
                >
                  <span className="tb-transcript-speaker">{message.role === 'user' ? '你' : '访谈员'}</span>
                  <p className="tb-transcript-text">{message.text}</p>
                </div>
              ))
            )}
          </div>
        </details>

        {notice ? (
          <div className={classNames('tb-ended-notice', notice.tone === 'error' ? 'is-error' : 'is-ok')} role="status" aria-live="polite">
            {notice.tone === 'error' ? <AlertIcon size={15} /> : <CheckCircleIcon size={15} />}
            <span>{notice.text}</span>
          </div>
        ) : null}

        {executeStatus === 'error' ? (
          <div className="tb-alert tb-alert-error" role="alert">
            <AlertIcon size={16} />
            <span>{executeState.error || '创建执行会话失败，请重试。'}</span>
            <button type="button" className="tb-alert-retry" onClick={onExecute}>
              <RefreshIcon size={13} />
              重试
            </button>
          </div>
        ) : null}

        {executeStatus === 'done' ? (
          <div className="tb-execute-done" role="status">
            <CheckCircleIcon size={17} />
            <div>
              <strong>{embedded ? '已发送到当前对话' : '已创建执行会话'}</strong>
              <p>
                {embedded
                  ? '这一轮调整已经交给当前对话接着处理。等它改完，可以点“再调整一轮”继续补充。'
                  : '对话内容已发送给执行会话，正在为你打开。如果页面没有跳转，可以在会话列表里找到它。'}
              </p>
            </div>
          </div>
        ) : null}

        {embedded ? (
          <div className="tb-ended-actions">
            <button
              type="button"
              className="tb-btn tb-btn-primary tb-execute-btn"
              onClick={onExecute}
              disabled={executing || !documentReady || executeStatus === 'done'}
              title={documentReady ? undefined : '完整文档生成后才能发送到当前对话'}
            >
              {executing ? <span className="tb-spin tb-spin-sm" /> : <PlayIcon size={14} />}
              {executing ? '正在发送…' : executeStatus === 'done' ? '已发送到当前对话' : '发送到当前对话'}
            </button>
            {typeof onNextRound === 'function' ? (
              <button type="button" className="tb-btn tb-btn-ghost" onClick={onNextRound} disabled={executing || starting}>
                {starting ? <span className="tb-spin tb-spin-sm" /> : <RefreshIcon size={15} />}
                {starting ? '正在接上当前对话…' : '再调整一轮'}
              </button>
            ) : null}
            <button type="button" className="tb-btn tb-btn-ghost" onClick={onContinue} disabled={executing || starting}>
              <ArrowRightIcon size={15} />
              继续聊
            </button>
            <button
              type="button"
              className="tb-btn tb-btn-ghost"
              onClick={onExport}
              disabled={executing || !documentReady}
              title={documentReady ? undefined : '完整文档生成后才能导出'}
            >
              <DownloadIcon size={15} />
              导出需求文档
            </button>
          </div>
        ) : (
          <div className="tb-ended-actions">
            <button type="button" className="tb-btn tb-btn-ghost" onClick={onExport} disabled={executing || !documentReady} title={documentReady ? undefined : '完整文档生成后才能导出'}>
              <DownloadIcon size={15} />
              导出需求文档
            </button>
            <button type="button" className="tb-btn tb-btn-primary tb-execute-btn" onClick={onExecute} disabled={executing || !documentReady} title={documentReady ? undefined : '完整文档生成后才能发送执行'}>
              {executing ? <span className="tb-spin tb-spin-sm" /> : <PlayIcon size={14} />}
              {executing ? '正在创建会话…' : '一键发送执行'}
            </button>
            <button type="button" className="tb-btn tb-btn-ghost" onClick={onContinue} disabled={executing}>
              <ArrowRightIcon size={15} />
              继续聊
            </button>
          </div>
        )}

        <div className="tb-ended-foot">
          <p>
            {embedded
              ? '发送到当前对话后，它会基于已经完成的工作接着改；不满意可以再调整一轮。导出需要一个完整生成成功的需求文档。'
              : '导出后可以在任意编辑器里继续补充；一键发送执行会把这份需求交给新的 DSH 会话逐项落实。导出与执行都需要完整需求文档先生成成功。'}
          </p>
          <button type="button" className="tb-ended-restart" onClick={onRestart}>
            重新开始一次访谈
          </button>
        </div>
      </div>
    </div>
  )
}
