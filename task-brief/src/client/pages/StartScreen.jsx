import * as React from 'react'
import { DURATIONS, classNames, formatBytes } from './shared.jsx'
import {
  AlertIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MicIcon,
  PlayIcon,
  SparkIcon,
  StopIcon,
  VolumeIcon,
} from './Icons.jsx'

const NOTES = [
  {
    icon: 'stop',
    title: '由你决定何时结束',
    text: '随时可以点击「结束访谈」，需求整理和对话记录都会保留。',
  },
  {
    icon: 'clock',
    title: '时长到达后才出结论',
    text: '时间到之前不会打断你，到点后可以生成正式结论，也可以接着聊。',
  },
  {
    icon: 'spark',
    title: '右侧实时整理',
    text: '边聊边整理成需求文档，任务名、交付物、验收标准都会自动归位。',
  },
]

function NoteIcon({ name }) {
  if (name === 'stop') return <StopIcon size={15} />
  if (name === 'clock') return <ClockIcon size={15} />
  return <SparkIcon size={15} />
}

export default function StartScreen({ onStart, starting, error, voiceState, embedded = false, blocked = false }) {
  const [selected, setSelected] = React.useState(embedded ? 5 : null)
  const [customOpen, setCustomOpen] = React.useState(false)
  const [customValue, setCustomValue] = React.useState('')
  const customInputRef = React.useRef(null)

  const customNumber = Number(customValue)
  const customValid = Number.isInteger(customNumber) && customNumber >= 1 && customNumber <= 180
  const customTouched = customValue.trim().length > 0
  const minutes = customOpen ? (customValid ? customNumber : null) : selected
  const canStart = Boolean(minutes) && !starting && !blocked

  React.useEffect(() => {
    if (customOpen && customInputRef.current) customInputRef.current.focus()
  }, [customOpen])

  const voiceHint = (() => {
    const state = voiceState || {}
    if (state.supported && state.readiness === 'ready') return '语音输入已就绪。开聊后点麦克风说话，也可以全程打字。'
    if (state.supported && state.readiness !== 'unavailable') {
      return '点麦克风直接说话，识别结果会作为消息发出；也可以全程打字完成。'
    }
    if (state.readiness === 'checking') return '正在检查语音能力；也可以直接打字完成访谈。'
    return '当前环境不支持语音输入，可以直接打字完成访谈。'
  })()

  function chooseDuration(value) {
    setCustomOpen(false)
    setSelected(value)
  }

  function chooseCustom() {
    setSelected(null)
    setCustomOpen(true)
  }

  function submit() {
    if (!canStart) return
    onStart(minutes * 60)
  }

  function submitFromEnter(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
    }
  }

  const notes = embedded
    ? [
        NOTES[0],
        NOTES[1],
        {
          icon: 'spark',
          title: '一轮轮接着改',
          text: '结束时把这一轮想调整的说清楚，发回当前对话即可；不合适的部分可以再来一轮。',
        },
      ]
    : NOTES

  return (
    <div className="tb-start">
      <div className="tb-start-inner">
        <header className="tb-hero">
          <span className="tb-eyebrow">
            <SparkIcon size={14} />
            {embedded ? '任务布置 · 继续调整当前对话' : '任务布置 · 语音需求访谈'}
          </span>
          <h1 className="tb-hero-title">
            {embedded ? '把这一轮想调整的说清楚' : '把任务说清楚，再开始做'}
          </h1>
          <p className="tb-hero-sub">
            {embedded
              ? '我会读取当前对话的内容，并接上上一轮的安排。你说、我记，结束后把这一轮调整发回当前对话。'
              : '用一次对话把要交出去的事聊清楚。你说、我记，右侧会同步整理成一份可以直接执行的需求文档。'}
          </p>
        </header>

        <section className="tb-start-card" aria-label="选择访谈时长">
          <div className="tb-start-card-head">
            <div>
              <h2 className="tb-start-card-title">这次准备聊多久？</h2>
              <p className="tb-start-card-sub">
                {embedded ? '先用几分钟把调整说清楚；随时可以结束，整理好后发回当前对话。' : '时长只影响能聊到多细，不影响随时结束。'}
              </p>
            </div>
            {minutes ? (
              <span className="tb-start-selected">
                <CheckIcon size={14} />
                已选 {minutes} 分钟
              </span>
            ) : null}
          </div>

          <div className="tb-dur-grid" role="radiogroup" aria-label="访谈时长">
            {DURATIONS.map(value => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={!customOpen && selected === value}
                className={classNames('tb-dur', !customOpen && selected === value && 'is-selected')}
                onClick={() => chooseDuration(value)}
              >
                <span className="tb-dur-value">{value}</span>
                <span className="tb-dur-unit">分钟</span>
              </button>
            ))}
            <button
              type="button"
              role="radio"
              aria-checked={customOpen}
              className={classNames('tb-dur', 'tb-dur-custom', customOpen && 'is-selected')}
              onClick={chooseCustom}
            >
              <span className="tb-dur-value">自定义</span>
              <span className="tb-dur-unit">1–180 分钟</span>
            </button>
          </div>

          {customOpen ? (
            <div className="tb-custom-row" onKeyDown={submitFromEnter}>
              <label className="tb-custom-field" htmlFor="tb-custom-minutes">
                <span>自定义时长</span>
                <span className="tb-custom-input-wrap">
                  <input
                    id="tb-custom-minutes"
                    ref={customInputRef}
                    className="tb-input tb-custom-input"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={180}
                    step={1}
                    placeholder="例如 25"
                    value={customValue}
                    onChange={event => setCustomValue(event.target.value)}
                  />
                  <span className="tb-custom-unit">分钟</span>
                </span>
              </label>
              {customTouched && !customValid ? (
                <p className="tb-field-error" role="alert">
                  请输入 1 到 180 之间的整数分钟。
                </p>
              ) : null}
            </div>
          ) : null}

          {error ? (
            <div className="tb-alert tb-alert-error" role="alert">
              <AlertIcon size={16} />
              <span>{error}</span>
            </div>
          ) : null}

          <button
            type="button"
            className="tb-start-btn"
            disabled={!canStart}
            title={blocked ? '请先打开一个对话' : undefined}
            onClick={submit}
            aria-busy={starting ? 'true' : 'false'}
          >
            {starting ? (
              <>
                <span className="tb-spin" />
                {embedded ? '正在接上当前对话…' : '正在开启访谈…'}
              </>
            ) : (
              <>
                <PlayIcon size={16} />
                {embedded ? '开始调整' : '开始访谈'}
                {minutes ? <span className="tb-start-btn-meta">{minutes} 分钟</span> : null}
              </>
            )}
          </button>
          <p className="tb-start-hint">{voiceHint}</p>
        </section>

        <ul className="tb-start-notes">
          {notes.map(note => (
            <li key={note.title} className="tb-note">
              <span className="tb-note-icon">
                <NoteIcon name={note.icon} />
              </span>
              <div>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="tb-start-foot">
          <MicIcon size={14} />
          {embedded
            ? '访谈内容仅用于整理这一轮调整，结束时可以发回当前对话，也可以导出 Markdown。'
            : '访谈内容仅用于整理本次需求，结束时可以导出 Markdown 或直接发送执行。'}
          <ArrowRightIcon size={14} />
        </p>
      </div>
    </div>
  )
}
