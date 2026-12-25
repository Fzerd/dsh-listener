/**
 * Client entry for the task-interview panel.
 *
 * Registers:
 * - `main` keyed panel `task-interview` (the full-page interview board)
 * - `sidebar.panellist` icon entry that opens the panel through the layout service
 * Injects the shared CSS once and renders InterviewPage with the host API, the
 * export/execute helpers, and the voice feature.
 */
import * as React from 'react'
import css from './generated-css.js'
import { createInterviewApi } from './host-api.js'
import { createExecutor } from './executor.js'
import { createVoiceFeature } from './generated-voice.js'
import InterviewPage from './generated-page.jsx'

const PANEL_ID = 'task-interview'
const STYLE_ID = 'dsh-task-interview-style'

function injectStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID) !== null) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = css
  document.head.appendChild(style)
}

/** @param {{ children?: import('react').ReactNode }} props */
class PanelBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) {
    return { error }
  }
  componentDidCatch(error) {
    console.error('[task-interview] panel crashed:', error)
  }
  render() {
    if (this.state.error !== null) {
      return React.createElement('div', { className: 'tb-crash' },
        React.createElement('h2', null, '需求访谈面板出错了'),
        React.createElement('p', null, String(this.state.error && this.state.error.message || this.state.error)),
        React.createElement('button', {
          type: 'button',
          className: 'tb-btn tb-btn-primary',
          onClick: () => this.setState({ error: null }),
        }, '重新打开'))
    }
    return this.props.children
  }
}

/** Sidebar entry icon (20px line art: speech bubble + mic). */
function TaskInterviewIcon(props) {
  const size = props && props.size ? props.size : 20
  return React.createElement('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round',
    'aria-hidden': 'true',
  },
    React.createElement('path', { d: 'M4.5 5.5h15v10.2l-3.1 2.6v-2.6H4.5z' }),
    React.createElement('path', { d: 'M9 9.2h6M9 12h3.6' }),
  )
}

export const inject = ['slots', 'layout', 'sessions', 'uiWorkspace']

export function apply(ctx) {
  injectStyles()

  const api = createInterviewApi()
  const executor = createExecutor(ctx)
  const voice = createVoiceFeature(React, ctx)

  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ID,
  }, () => React.createElement(PanelBoundary, null,
    React.createElement(InterviewPage, { ctx, api, executor, voice }))))

  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ID,
    order: 5,
    label: () => '任务布置',
  }, TaskInterviewIcon))
}
