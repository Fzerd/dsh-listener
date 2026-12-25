import * as React from 'react'
import { classNames } from './shared.jsx'
import { AlertIcon, XIcon } from './Icons.jsx'

/**
 * 轻量确认弹层：页面内绝对定位覆盖（不依赖 portal），支持 Esc 关闭与焦点落位。
 * open=false 时不渲染任何内容。
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  detail,
  confirmLabel = '确认',
  cancelLabel = '取消',
  tone = 'default',
  loading = false,
  onConfirm,
  onCancel,
}) {
  const confirmRef = React.useRef(null)
  const onCancelRef = React.useRef(onCancel)
  onCancelRef.current = onCancel

  React.useEffect(() => {
    if (!open) return undefined
    const node = confirmRef.current
    if (node) {
      try {
        node.focus()
      } catch (err) {
        /* 忽略聚焦失败 */
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape' && !loading) {
        event.preventDefault()
        if (typeof onCancelRef.current === 'function') onCancelRef.current()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, loading])

  if (!open) return null

  return (
    <div
      className="tb-modal"
      role="presentation"
      onMouseDown={event => {
        if (event.target === event.currentTarget && !loading) onCancel()
      }}
    >
      <div className={classNames('tb-dialog', `is-${tone}`)} role="dialog" aria-modal="true" aria-labelledby="tb-dialog-title">
        <button type="button" className="tb-dialog-close" onClick={onCancel} disabled={loading} aria-label="关闭">
          <XIcon size={15} />
        </button>
        <div className="tb-dialog-icon" aria-hidden="true">
          <AlertIcon size={18} />
        </div>
        <h2 className="tb-dialog-title" id="tb-dialog-title">{title}</h2>
        {message ? <p className="tb-dialog-text">{message}</p> : null}
        {detail ? <p className="tb-dialog-detail">{detail}</p> : null}
        <div className="tb-dialog-actions">
          <button type="button" className="tb-btn tb-btn-ghost" onClick={onCancel} disabled={loading}>
            {cancelLabel}
          </button>
          <button
            ref={confirmRef}
            type="button"
            className={classNames('tb-btn', tone === 'danger' ? 'tb-btn-danger' : 'tb-btn-primary')}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? <span className="tb-spin tb-spin-sm" /> : null}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * 执行位置选择：默认工作区 / 已有项目 / 新建项目。
 * open=false 时不渲染。
 */
export function ExecuteDialog({
  open,
  targets,
  choice,
  newProject,
  loading,
  onChoiceChange,
  onNewProjectChange,
  onConfirm,
  onCancel,
}) {
  if (!open) return null
  const items = Array.isArray(targets && targets.items) ? targets.items : []
  const mode = (choice && choice.mode) || 'default'
  const activeWorkspaceId = (choice && choice.workspaceId) || ''
  const project = newProject || { parentPath: '', name: '' }
  const projectReady = project.parentPath.trim().length > 0 && project.name.trim().length > 0
  const canConfirm = !loading && (mode === 'default' || (mode === 'workspace' && activeWorkspaceId) || (mode === 'new' && projectReady))

  return (
    <div
      className="tb-modal"
      role="presentation"
      onMouseDown={event => {
        if (event.target === event.currentTarget && !loading) onCancel()
      }}
    >
      <div className="tb-dialog tb-exec-dialog" role="dialog" aria-modal="true" aria-labelledby="tb-exec-title">
        <button type="button" className="tb-dialog-close" onClick={onCancel} disabled={loading} aria-label="关闭">
          <XIcon size={15} />
        </button>
        <h2 className="tb-dialog-title" id="tb-exec-title">在哪里执行这项任务？</h2>
        <p className="tb-dialog-text">执行会在一个新的 DSH 会话里逐项推进。选一个已有项目，或新建一个项目目录。</p>
        {targets && targets.status === 'loading' ? (
          <p className="tb-dialog-detail">
            <span className="tb-spin tb-spin-sm" /> 正在读取项目…
          </p>
        ) : null}
        {targets && targets.status === 'error' ? <p className="tb-dialog-detail">读取项目列表失败：{targets.error}，可以先用默认工作区执行。</p> : null}
        <div className="tb-exec-options">
          <label className={classNames('tb-exec-option', mode === 'default' && 'is-active')}>
            <input
              type="radio"
              name="tb-exec-target"
              checked={mode === 'default'}
              onChange={() => onChoiceChange({ mode: 'default', workspaceId: '' })}
            />
            <span className="tb-exec-option-main">
              <strong>默认工作区</strong>
              <span>不单独建项目，直接在默认工作区执行</span>
            </span>
          </label>
          {items.map(item => {
            const active = mode === 'workspace' && activeWorkspaceId === item.workspaceId
            return (
              <label key={item.workspaceId} className={classNames('tb-exec-option', active && 'is-active')}>
                <input
                  type="radio"
                  name="tb-exec-target"
                  checked={active}
                  onChange={() => onChoiceChange({ mode: 'workspace', workspaceId: item.workspaceId })}
                />
                <span className="tb-exec-option-main">
                  <strong>{item.title}</strong>
                  <span>{item.path}</span>
                </span>
              </label>
            )
          })}
          <label className={classNames('tb-exec-option', mode === 'new' && 'is-active')}>
            <input type="radio" name="tb-exec-target" checked={mode === 'new'} onChange={() => onChoiceChange({ mode: 'new', workspaceId: '' })} />
            <span className="tb-exec-option-main">
              <strong>新建项目</strong>
              <span>新建一个目录并注册为工作区</span>
            </span>
          </label>
          {mode === 'new' ? (
            <div className="tb-exec-new">
              <label>
                <span>父目录</span>
                <input
                  className="tb-exec-input"
                  value={project.parentPath}
                  placeholder="例如 /home/user/projects"
                  onChange={event => onNewProjectChange({ ...project, parentPath: event.target.value })}
                />
              </label>
              <label>
                <span>项目名</span>
                <input
                  className="tb-exec-input"
                  value={project.name}
                  placeholder="例如 客户跟进提醒"
                  onChange={event => onNewProjectChange({ ...project, name: event.target.value })}
                />
              </label>
            </div>
          ) : null}
        </div>
        <div className="tb-dialog-actions">
          <button type="button" className="tb-btn tb-btn-ghost" onClick={onCancel} disabled={loading}>
            取消
          </button>
          <button type="button" className="tb-btn tb-btn-primary" onClick={onConfirm} disabled={!canConfirm}>
            {loading ? <span className="tb-spin tb-spin-sm" /> : null}
            开始执行
          </button>
        </div>
      </div>
    </div>
  )
}
