import * as React from 'react'
import { classNames, formatClock } from './shared.jsx'
import { SparkIcon } from './Icons.jsx'

/**
 * 访谈顶栏：状态、倒计时（组件内部自走，避免整页每秒重渲染）、结论与结束入口。
 * 倒计时完全由 deadline（epoch ms）计算，phase 以宿主事件为准。
 */
export default function TopBar({
  phase,
  deadline,
  durationMs,
  canConclude,
  busy,
  onConclude,
  onEnd,
  onTimeUp,
}) {
  const [now, setNow] = React.useState(() => Date.now())
  const timeUpFiredRef = React.useRef(false)
  const onTimeUpRef = React.useRef(onTimeUp)
  onTimeUpRef.current = onTimeUp

  const remaining = deadline ? Math.max(0, deadline - now) : 0
  const total = Math.max(1000, Number(durationMs) || 0)
  const ratio = Math.min(1, Math.max(0, remaining / total))
  const isConcluding = phase === 'concluding'
  const isOvertime = phase === 'overtime' || remaining <= 0
  const critical = !isConcluding && remaining > 0 && remaining <= 60 * 1000

  React.useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const timer = window.setInterval(tick, 500)
    return () => window.clearInterval(timer)
  }, [deadline])

  React.useEffect(() => {
    timeUpFiredRef.current = false
    setNow(Date.now())
    // 换了新的访谈（deadline 变化）就重置「时间到」触发标记
  }, [deadline])

  React.useEffect(() => {
    if (remaining > 0 || timeUpFiredRef.current) return
    timeUpFiredRef.current = true
    if (typeof onTimeUpRef.current === 'function') onTimeUpRef.current()
  }, [remaining])

  const statusLabel = isConcluding ? '正在生成结论' : phase === 'ended' ? '已结束' : isOvertime ? '时长已到' : '进行中'
  const statusTone = isConcluding ? 'accent' : phase === 'ended' ? 'muted' : isOvertime ? 'amber' : 'live'

  return (
    <header className="tb-topbar">
      <div className="tb-topbar-left">
        <div className="tb-topbar-titles">
          <span className="tb-topbar-eyebrow">任务布置</span>
          <h1 className="tb-topbar-title">需求访谈</h1>
        </div>
        <span className={classNames('tb-status', `is-${statusTone}`)}>
          <span className="tb-status-dot" />
          {statusLabel}
        </span>
      </div>

      <div
        className={classNames(
          'tb-countdown',
          critical && 'is-critical',
          isConcluding && 'is-concluding',
          isOvertime && !critical && 'is-overtime',
        )}
        role="timer"
        aria-label={`剩余时间 ${formatClock(remaining)}`}
      >
        <div className="tb-countdown-top">
          <span className="tb-countdown-label">{remaining <= 0 ? '时间到' : '剩余时间'}</span>
          <span className="tb-countdown-value">{formatClock(remaining)}</span>
        </div>
        <div className="tb-countdown-track">
          <span className="tb-countdown-bar" style={{ width: `${ratio * 100}%` }} />
        </div>
      </div>

      <div className="tb-topbar-actions">
        {(isOvertime || isConcluding) && !isConcluding ? (
          <button
            type="button"
            className="tb-btn tb-btn-primary tb-conclude-btn"
            onClick={onConclude}
            disabled={busy}
            title={busy ? '请等当前回复完成' : '根据目前的对话生成正式结论'}
          >
            <SparkIcon size={15} />
            生成结论
          </button>
        ) : null}
        {isConcluding ? (
          <span className="tb-concluding-pill" aria-live="polite">
            <span className="tb-spin" />
            正在生成结论
          </span>
        ) : null}
        <button type="button" className="tb-btn tb-btn-ghost tb-end-btn" onClick={onEnd}>
          结束访谈
        </button>
      </div>
    </header>
  )
}
