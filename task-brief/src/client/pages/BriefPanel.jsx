import * as React from 'react'
import { BRIEF_SECTIONS, classNames, hasContent } from './shared.jsx'
import { CheckCircleIcon, InfoIcon } from './Icons.jsx'

function SectionBody({ value }) {
  if (Array.isArray(value)) {
    return (
      <ul className="tb-brief-list">
        {value.map((item, index) => (
          <li key={`${index}-${item.slice(0, 16)}`}>
            <span className="tb-brief-bullet" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  }
  return <p className="tb-brief-text">{value}</p>
}

function BriefSection({ section, value, token }) {
  const filled = hasContent(value)
  return (
    <article className={classNames('tb-brief-sec', filled ? 'is-filled' : 'is-empty')}>
      {token ? <span key={token} className="tb-brief-flash" aria-hidden="true" /> : null}
      <h3 className="tb-brief-sec-label">{section.label}</h3>
      {filled ? (
        <SectionBody value={value} />
      ) : (
        <p className="tb-brief-placeholder">
          <span className="tb-brief-placeholder-dot" aria-hidden="true" />
          {section.placeholder}
        </p>
      )}
    </article>
  )
}

export default function BriefPanel({ brief, completed, flashes, phase, concluded }) {
  const total = BRIEF_SECTIONS.length
  const percent = Math.round((completed / total) * 100)
  const hint = phase === 'concluding'
    ? '正在生成正式结论，整理即将更新'
    : concluded
      ? '结论已生成，可以结束访谈或继续补充'
      : '随对话实时更新，随时可以补充'

  return (
    <section className="tb-brief" aria-label="实时需求整理">
      <header className="tb-brief-head">
        <div className="tb-brief-head-row">
          <div>
            <span className="tb-col-eyebrow">需求面板</span>
            <h2 className="tb-col-title">实时需求整理</h2>
          </div>
          <div className="tb-brief-score" aria-label={`已完成 ${completed} 项，共 ${total} 项`}>
            <span className="tb-brief-score-value">{completed}</span>
            <span className="tb-brief-score-total">/{total}</span>
          </div>
        </div>
        <div className="tb-brief-progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed}>
          <span className="tb-brief-progress-bar" style={{ width: `${percent}%` }} />
        </div>
        <p className="tb-brief-status">
          {completed >= total ? <CheckCircleIcon size={13} /> : <InfoIcon size={13} />}
          {completed >= total ? `${total} 项信息已整理完整` : hint}
        </p>
      </header>

      <div className="tb-brief-body tb-scroll">
        {BRIEF_SECTIONS.map(section => (
          <BriefSection
            key={section.key}
            section={section}
            value={brief ? brief[section.key] : ''}
            token={flashes ? flashes[section.key] : 0}
          />
        ))}
        <p className="tb-brief-foot">访谈结束后，这份整理会变成完整的需求文档。</p>
      </div>
    </section>
  )
}
