/**
 * 任务布置 · 语音需求访谈 — 前端共享常量与纯函数。
 * 仅被 pages/*.jsx 引用，不依赖宿主 API。
 */

export const DURATIONS = [5, 10, 15, 20, 30, 45, 60]

export const MAX_ATTACHMENT_CHARS = 20000
export const MAX_ATTACHMENTS = 6

/** 会被当成文本读取内容的扩展名（其余只发送文件名说明）。 */
export const TEXT_EXTENSIONS = new Set([
  '.txt', '.md', '.markdown', '.json', '.csv', '.tsv', '.js', '.mjs', '.cjs',
  '.jsx', '.ts', '.tsx', '.py', '.html', '.htm', '.css', '.scss', '.less',
  '.yaml', '.yml', '.toml', '.ini', '.conf', '.xml', '.log', '.sql', '.sh',
  '.bash', '.java', '.go', '.rs', '.c', '.h', '.cpp', '.hpp', '.rb', '.php',
  '.vue', '.svelte', '.srt', '.vtt', '.env', '.gitignore', '.dockerfile',
])

export const SESSION_KEY = 'dsh-task-interview/session'
const SESSION_TTL_MS = 6 * 60 * 60 * 1000

/** 右侧实时需求面板的字段（顺序即展示顺序，与 Host 端 BRIEF_LABELS 对齐）。 */
export const BRIEF_SECTIONS = [
  { key: 'title', label: '任务名', kind: 'text', placeholder: '还没定名，继续聊会补上' },
  { key: 'summary', label: '需求概述', kind: 'text', placeholder: '还在了解整体情况' },
  { key: 'background', label: '背景与现状', kind: 'text', placeholder: '还没聊到为什么要做' },
  { key: 'goals', label: '目标与成功标准', kind: 'list', placeholder: '还没聊到要达成什么' },
  { key: 'audience', label: '使用对象与场景', kind: 'list', placeholder: '还没聊到给谁用' },
  { key: 'deliverables', label: '交付物', kind: 'list', placeholder: '还没聊到交付什么' },
  { key: 'scope', label: '范围与不做什么', kind: 'list', placeholder: '还没聊到不做什么' },
  { key: 'workflow', label: '关键流程', kind: 'list', placeholder: '还没聊到具体怎么走一遍' },
  { key: 'dataSources', label: '数据与系统', kind: 'list', placeholder: '还没聊到数据从哪来、对接什么系统' },
  { key: 'constraints', label: '约束条件', kind: 'list', placeholder: '还没聊到限制条件' },
  { key: 'qualityBar', label: '质量与验收', kind: 'list', placeholder: '还没聊到验收标准' },
  { key: 'materials', label: '已有材料', kind: 'list', placeholder: '还没聊到可用的材料' },
  { key: 'timeline', label: '时间要求', kind: 'text', placeholder: '还没聊到时间要求' },
  { key: 'assumptions', label: '默认假设（下游自主决定）', kind: 'list', placeholder: '暂时还没有替你决定的默认值' },
  { key: 'risks', label: '风险与依赖', kind: 'list', placeholder: '还没聊到风险和依赖' },
  { key: 'openQuestions', label: '待确认', kind: 'list', placeholder: '暂无待确认事项' },
]

export const EMPTY_BRIEF = Object.freeze({
  title: '',
  summary: '',
  background: '',
  goals: [],
  audience: [],
  deliverables: [],
  scope: [],
  workflow: [],
  dataSources: [],
  constraints: [],
  qualityBar: [],
  materials: [],
  timeline: '',
  assumptions: [],
  risks: [],
  openQuestions: [],
  nextActions: [],
})

const TEXT_KEYS = new Set(['title', 'summary', 'background', 'timeline'])
const TEXT_LIMITS = { title: 200, summary: 6000, background: 4000, timeline: 800 }

export function emptyBrief() {
  const out = {}
  for (const key of Object.keys(EMPTY_BRIEF)) {
    out[key] = Array.isArray(EMPTY_BRIEF[key]) ? [] : ''
  }
  return out
}

function asCleanString(value, maxLength = 2400) {
  if (typeof value !== 'string') return ''
  return value.replace(/\r\n?/g, '\n').trim().slice(0, maxLength)
}

function asCleanList(value, maxItems = 12, maxLength = 600) {
  const source = typeof value === 'string' ? [value] : Array.isArray(value) ? value : []
  const out = []
  for (const entry of source) {
    const text = asCleanString(entry, maxLength)
    if (!text) continue
    if (!out.includes(text)) out.push(text)
    if (out.length >= maxItems) break
  }
  return out
}

/** 把宿主返回的 brief 归一化，保证 UI 侧拿到的字段类型永远合法。 */
export function normalizeBrief(raw) {
  const brief = emptyBrief()
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return brief
  for (const section of BRIEF_SECTIONS) {
    if (section.kind === 'list') brief[section.key] = asCleanList(raw[section.key])
    else brief[section.key] = asCleanString(raw[section.key], TEXT_LIMITS[section.key] ?? 2400)
  }
  brief.nextActions = asCleanList(raw.nextActions)
  return brief
}

export function hasContent(value) {
  if (Array.isArray(value)) return value.some(item => String(item || '').trim().length > 0)
  return typeof value === 'string' && value.trim().length > 0
}

export function briefFilledCount(brief) {
  if (!brief) return 0
  let count = 0
  for (const section of BRIEF_SECTIONS) {
    if (hasContent(brief[section.key])) count += 1
  }
  return count
}

export function formatClock(ms) {
  const totalSeconds = Math.max(0, Math.ceil(Number(ms || 0) / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function formatDuration(ms) {
  const totalMinutes = Math.max(0, Math.round(Number(ms || 0) / 60000))
  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    return minutes > 0 ? `${hours} 小时 ${minutes} 分钟` : `${hours} 小时`
  }
  return `${totalMinutes || 1} 分钟`
}

export function formatDateTime(timestamp) {
  const value = Number(timestamp)
  if (!Number.isFinite(value) || value <= 0) return ''
  try {
    return new Date(value).toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch (err) {
    return ''
  }
}

export function uid(prefix = 'tb') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

/** 从任意消息数组里取出可渲染的结构，并压缩超长用户消息（附件全文）。 */
export function normalizeMessages(list) {
  if (!Array.isArray(list)) return []
  const out = []
  for (const item of list) {
    if (!item || typeof item !== 'object') continue
    const role = item.role === 'user' ? 'user' : 'assistant'
    let text = typeof item.text === 'string' ? item.text : ''
    if (!text) continue
    if (role === 'user' && text.length > 1600) {
      text = `${text.slice(0, 800).trimEnd()}\n\n…（随消息发送的附件内容已省略）`
    }
    const message = {
      id: typeof item.id === 'string' && item.id ? item.id : uid('msg'),
      role,
      text,
      at: Number(item.at) || Date.now(),
    }
    if (typeof item.kind === 'string') message.kind = item.kind
    if (Array.isArray(item.attachments)) {
      message.attachments = item.attachments.filter(name => typeof name === 'string' && name)
    }
    out.push(message)
  }
  return out
}

export function stripForSpeech(text) {
  return String(text || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^[#>\-*+\s]+/gm, ' ')
    .replace(/[*_~|]/g, '')
    .replace(/【[^】]*】/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 600)
}

export function fileExtension(name) {
  const value = String(name || '')
  const index = value.lastIndexOf('.')
  if (index <= 0) return ''
  return value.slice(index).toLowerCase()
}

export function formatBytes(bytes) {
  const size = Number(bytes)
  if (!Number.isFinite(size) || size <= 0) return ''
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
  return `${(size / (1024 * 1024)).toFixed(1)} MB`
}

export function readStoredSession() {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return null
    const raw = window.sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || typeof data.interviewId !== 'string' || !data.interviewId) return null
    if (Date.now() - (Number(data.savedAt) || 0) > SESSION_TTL_MS) return null
    return data
  } catch (err) {
    return null
  }
}

export function storeSession(data) {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...data, savedAt: Date.now() }))
  } catch (err) {
    /* sessionStorage 不可用时静默降级为内存状态 */
  }
}

export function clearStoredSession() {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return
    window.sessionStorage.removeItem(SESSION_KEY)
  } catch (err) {
    /* 忽略 */
  }
}

export function errorText(err) {
  if (!err) return '操作没有完成，请重试。'
  if (err.code === 'aborted') return ''
  if (err.code === 'interview-not-found') return '这次访谈已经失效，请重新开始一次访谈。'
  if (err.code === 'too-early') return '访谈时长还没到，先继续聊一会儿吧。'
  if (err.code === 'busy') return '上一条消息还在处理中，稍等片刻再试。'
  if (err.code === 'ended') return '这次访谈已经结束，可以重新开始一次访谈。'
  if (err.code === 'bad-duration') return '请选择 1 到 180 分钟之间的访谈时长。'
  if (err.name === 'AbortError') return ''
  if (typeof err.message === 'string' && err.message.trim()) return err.message.trim()
  return '网络连接不稳定，请稍后重试。'
}

export function classNames(...values) {
  return values.filter(Boolean).join(' ')
}
