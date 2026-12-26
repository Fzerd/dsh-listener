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
const SIDEBAR_TAB_ID = 'dsh-task-interview/sidebar'
const SIDEBAR_TAB_KIND = 'task-interview-sidebar'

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

export const inject = ['slots', 'layout', 'sessions', 'uiWorkspace', 'sidebarRight', 'sidebarRightTabs']

export function apply(ctx) {
  injectStyles()

  const api = createInterviewApi()
  const executor = createExecutor(ctx)
  const voice = createVoiceFeature(React, ctx)

  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: SIDEBAR_TAB_ID,
    kind: SIDEBAR_TAB_KIND,
    priority: 'extension',
    keepMounted: true,
    title: () => '任务布置',
    guide: [{
      id: 'task-interview',
      order: 30,
      title: () => '任务布置',
      description: () => '围绕当前对话，用语音继续调整任务',
      icon: TaskInterviewIcon,
    }],
  }), 'task-interview: sidebar tab type')

  ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab',
    key: SIDEBAR_TAB_ID,
  }, props => React.createElement(PanelBoundary, null,
    React.createElement(InterviewPage, {
      ctx,
      api,
      executor,
      voice,
      embedded: true,
      sessionId: props && props.sessionId ? props.sessionId : null,
    }))))

  // One compact icon in the conversation header opens the right-sidebar tab
  // for that same Session. The tab body resolves its interview by sessionId,
  // so it never needs navigation parameters (and survives a layout restore).
  ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register({
    name: 'conversation.session.header.utilities',
    id: 'task-interview-open',
    order: -5,
    inject: () => ({
      open: () => ctx.sidebarRight.openTab(SIDEBAR_TAB_KIND),
    }),
  }, props => React.createElement('button', {
    type: 'button',
    className: 'tb-header-trigger',
    title: '在当前对话中安排任务',
    'aria-label': '在当前对话中安排任务（任务布置）',
    onClick: props && props.open,
  }, React.createElement(TaskInterviewIcon, { size: 16 }))))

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
