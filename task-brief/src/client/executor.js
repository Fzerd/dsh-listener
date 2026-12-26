/**
 * Export / execute helpers for a finished requirement interview.
 *
 * - generateDocument: ask the Host to turn the whole interview into a full
 *   requirement Markdown document (3000-5000 chars), streamed back.
 * - exportMarkdown:   download that document (falls back to the brief snapshot).
 * - listWorkspaces / createProject: choose where the execution Session lives.
 * - executeBrief:     create a new Session in the chosen workspace, prompt it to
 *                     execute the requirement item by item, then reveal it.
 */

import { createInterviewApi } from './host-api.js'

const FIELD_LABELS = {
  title: '任务名',
  summary: '需求概述',
  background: '背景与现状',
  goals: '目标与成功标准',
  audience: '使用对象与场景',
  deliverables: '交付物',
  scope: '范围与不做什么',
  workflow: '关键流程',
  dataSources: '数据与系统',
  constraints: '约束条件',
  qualityBar: '质量与验收',
  materials: '已有材料',
  timeline: '时间要求',
  assumptions: '默认假设（下游自主决定）',
  risks: '风险与依赖',
  openQuestions: '待确认问题',
  nextActions: '执行项',
}

function asText(value) {
  if (typeof value === 'string') return value.trim()
  if (Array.isArray(value)) return value.filter(item => typeof item === 'string' && item.trim().length > 0).map(item => item.trim())
  return ''
}

function formatTranscript(transcript) {
  if (!Array.isArray(transcript)) return ''
  return transcript
    .filter(message => message && typeof message.text === 'string' && message.text.trim().length > 0)
    .map(message => `**${message.role === 'assistant' ? '访谈员' : '用户'}**：${message.text.trim()}`)
    .join('\n\n')
}

/** Best-effort title when the brief has none: document heading, then first user sentence. */
function deriveTitle(brief, document, transcript) {
  const direct = asText(brief && brief.title)
  if (direct.length > 0) return direct
  if (typeof document === 'string') {
    const first = document.match(/^#{1,3}\s+(.+)$/m)
    if (first) {
      const cleaned = first[1].replace(/[·•].*$/, '').trim()
      if (cleaned.length > 0) return cleaned.slice(0, 40)
    }
  }
  if (Array.isArray(transcript)) {
    const firstUser = transcript.find(message => message && message.role === 'user' && typeof message.text === 'string' && message.text.trim().length > 0)
    if (firstUser) {
      const text = firstUser.text.trim().replace(/\s+/g, ' ').slice(0, 24)
      if (text.length > 0) return text
    }
  }
  return '任务需求'
}

/** Download-ready Markdown: prefer the full generated document. */
export function briefToMarkdown(brief, transcript, document) {
  const source = brief ?? {}
  const title = deriveTitle(source, document, transcript)
  const generated = typeof document === 'string' ? document.trim() : ''
  if (generated.length > 0) {
    const transcriptText = formatTranscript(transcript)
    return `# ${title}\n\n> 由「任务布置」语音需求访谈整理 · ${new Date().toLocaleString('zh-CN')}\n\n${generated}\n${transcriptText ? `\n---\n\n## 附：访谈记录\n\n${transcriptText}\n` : ''}`
  }
  const lines = []
  lines.push(`# ${title}`, '')
  lines.push(`> 由「任务布置」语音需求访谈整理 · ${new Date().toLocaleString('zh-CN')}`, '')

  for (const [key, label] of Object.entries(FIELD_LABELS)) {
    if (key === 'title') continue
    const value = asText(source[key])
    if (Array.isArray(value)) {
      if (value.length === 0) continue
      lines.push(`## ${label}`, '')
      for (const item of value) lines.push(`- ${item}`)
      lines.push('')
    } else if (typeof value === 'string' && value.length > 0) {
      lines.push(`## ${label}`, '', value, '')
    }
  }

  const transcriptText = formatTranscript(transcript)
  if (transcriptText) {
    lines.push('---', '', '## 访谈记录', '', transcriptText, '')
  }
  return lines.join('\n')
}

function slugify(title) {
  const fallback = '任务需求'
  const base = (typeof title === 'string' && title.trim().length > 0 ? title : fallback)
    .replace(/[\\/:*?"<>|\n\r]/g, ' ')
    .replace(/\s+/g, '-')
    .slice(0, 40)
  return `${base || fallback}-需求.md`
}

/** Render the requirement and checklist shared by execution and follow-up prompts. */
function buildRequirementBody(brief, document) {
  const source = brief ?? {}
  const title = deriveTitle(source, document)
  const generated = typeof document === 'string' ? document.trim() : ''
  const sections = []
  const section = (label, value) => {
    const text = asText(value)
    if (Array.isArray(text)) {
      if (text.length === 0) return
      sections.push(`### ${label}`, ...text.map(item => `- ${item}`), '')
    } else if (typeof text === 'string' && text.length > 0) {
      sections.push(`### ${label}`, '', text, '')
    }
  }
  if (generated.length === 0) {
    section('需求概述', source.summary)
    section('背景与现状', source.background)
    section('目标与成功标准', source.goals)
    section('使用对象与场景', source.audience)
    section('交付物', source.deliverables)
    section('范围与不做什么', source.scope)
    section('关键流程', source.workflow)
    section('数据与系统', source.dataSources)
    section('约束条件', source.constraints)
    section('质量与验收', source.qualityBar)
    section('已有材料', source.materials)
    section('时间要求', source.timeline)
    section('默认假设（下游自主决定）', source.assumptions)
    section('风险与依赖', source.risks)
    section('待确认事项', source.openQuestions)
  }

  const actions = asText(source.nextActions)
  const checklist = Array.isArray(actions) && actions.length > 0 ? [...actions] : []
  if (checklist.length === 0 && generated.length === 0) {
    const deliverables = asText(source.deliverables)
    if (Array.isArray(deliverables)) for (const item of deliverables) checklist.push(`完成：${item}`)
  }

  const body = generated.length > 0
    ? `以下是本次任务的需求文档（由语音需求访谈整理）：\n\n${generated}`
    : sections.join('\n')

  return { title, body, checklist }
}

function renderRequirement(title, body, checklist) {
  return `## 任务：${title}

${body}
${checklist.length > 0 ? `\n### 执行项（逐项完成）\n\n${checklist.map((item, index) => `${index + 1}. ${item}`).join('\n')}\n` : ''}`
}

/**
 * Build the execution prompt a fresh Session receives.
 * @param {object} brief organized requirement
 * @param {string} [document] full generated requirement document
 */
export function briefToExecutionPrompt(brief, document) {
  const { title, body, checklist } = buildRequirementBody(brief, document)
  return `这是一份由用户通过语音需求访谈确认的任务需求，请直接开始执行。

${renderRequirement(title, body, checklist)}
## 执行要求

1. 先用 todo_write 把需求拆成任务清单（逐项一条，标注先后顺序）。
2. 从第一项开始逐项执行；每完成一项就更新任务清单并简要说明结果，不要一次性空谈方案。
3. 需求里「默认假设」视为已确认：按假设直接做，不需要回来确认；需要用户拍板且会阻塞的，一次只问关键的一个问题。
4. 全部完成后，给出结果清单：完成了什么、产物在哪里、还剩什么。
`
}

/**
 * Build the prompt for another round inside the conversation that already did
 * the work. It references the existing result instead of asking for a redo.
 * @param {object} brief adjusted requirement
 * @param {string} [document] full generated requirement document
 */
export function briefToFollowUpPrompt(brief, document) {
  const { title, body, checklist } = buildRequirementBody(brief, document)
  return `请继续处理当前对话里的任务。用户刚刚通过语音访谈对现有结果提出了调整：这是在已经完成的工作基础上的后续修改，不是从零重做。

${renderRequirement(`本轮调整：${title}`, body, checklist)}
## 本轮调整要求

1. 先结合当前对话和已有产物，确认这次要改的范围；已经正确的部分保持不动，不要整体重写。
2. 只修改与本次调整有关的内容，并补做必要的验证；有依赖的地方一起处理。
3. 如果需求里还有「待确认事项」会影响执行，一次只问最关键的一个；「默认假设」直接采用，不必回来确认。
4. 完成后说明：这次改了什么、产物在哪里、验证结果如何、还剩什么。
`
}

function textFromMessage(message) {
  if (!message || typeof message !== 'object') return ''
  if (typeof message.text === 'string') return message.text.trim()
  const fromBlocks = content => {
    if (typeof content === 'string') return content.trim()
    if (!Array.isArray(content)) return ''
    return content
      .filter(block => block && block.type === 'text' && typeof block.text === 'string')
      .map(block => block.text)
      .join('\n')
      .trim()
  }
  if (Array.isArray(message.content)) return fromBlocks(message.content)
  if (message.content && typeof message.content === 'object') return fromBlocks(message.content.content)
  return ''
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  window.setTimeout(() => {
    anchor.remove()
    URL.revokeObjectURL(url)
  }, 1000)
}

export function createExecutor(ctx) {
  const api = createInterviewApi()
  const service = name => {
    try {
      return ctx.get(name)
    } catch {
      return undefined
    }
  }
  const uiWorkspaceOf = () => service('uiWorkspace') ?? (ctx && ctx.uiWorkspace)

  return {
    /**
     * Stream-generate the full requirement document for an interview.
     * @returns {Promise<{ markdown: string }>}
     */
    async generateDocument(interviewId, options = {}) {
      if (!interviewId) throw new Error('访谈已失效，无法生成文档')
      let markdown = ''
      await api.document({ interviewId, refresh: options.refresh === true }, {
        signal: options.signal,
        onEvent(event) {
          if (event && event.type === 'delta' && typeof event.text === 'string') {
            markdown += event.text
            if (typeof options.onDelta === 'function') options.onDelta(event.text)
          } else if (event && event.type === 'done' && typeof event.markdown === 'string') {
            markdown = event.markdown
          }
        },
      })
      return { markdown }
    },

    /** Download the brief as Markdown; returns the file name. */
    exportMarkdown(brief, transcript, document) {
      const filename = slugify(brief && brief.title)
      downloadText(filename, briefToMarkdown(brief, transcript, document))
      return filename
    },

    /**
     * Read the recent conversation so the interviewer can ask about adjustments
     * against what was actually done. Returns recent user/assistant text only.
     * @returns {Promise<{text: string, messageCount: number, hasMore: boolean, truncated: boolean}>}
     */
    async collectSessionContext(sessionId, options = {}) {
      if (!sessionId) throw new Error('当前对话不存在，无法读取上下文')
      const sessions = service('sessions')
      if (!sessions || typeof sessions.using !== 'function') {
        throw new Error('会话服务尚未就绪，请稍后重试')
      }
      const maxChars = Math.max(1000, Math.min(40000, Number(options.maxChars) || 18000))
      let snapshot = null
      await sessions.using(sessionId, { source: 'task-interview-context' }, async reference => {
        const eventSource = reference.binding && reference.binding.eventSource
        if (eventSource && typeof eventSource.getSnapshot === 'function') {
          snapshot = await eventSource.getSnapshot()
        }
      })
      if (!snapshot) return { text: '', messageCount: 0, hasMore: false, truncated: false }

      const messages = []
      const entries = Array.isArray(snapshot.entries) ? snapshot.entries : []
      for (const entry of entries) {
        if (!entry || entry.type !== 'event' || !entry.event) continue
        const event = entry.event
        const data = event.data && typeof event.data === 'object' ? event.data : {}
        const message = data.message && typeof data.message === 'object' ? data.message : data
        if (event.type === 'user/message') {
          const sourceKind = message.source && message.source.kind
          if (typeof sourceKind === 'string' && sourceKind !== 'user') continue
          const text = textFromMessage(message)
          if (!text) continue
          // Do not feed our own follow-up dispatch prompt back into the interviewer.
          if (text.startsWith('请继续处理当前对话里的任务。用户刚刚通过语音访谈')) continue
          messages.push({ role: '用户', text })
        } else if (event.type === 'assistant/message') {
          const text = textFromMessage(message)
          if (text) messages.push({ role: '助手', text })
        }
      }

      const selected = []
      let remaining = maxChars
      let truncated = false
      for (let index = messages.length - 1; index >= 0; index -= 1) {
        const item = messages[index]
        const prefix = `${item.role}：`
        const budget = remaining - prefix.length - 2
        if (budget <= 0) {
          truncated = true
          break
        }
        let body = item.text
        if (body.length > Math.min(6000, budget)) {
          body = body.slice(0, Math.min(6000, budget)).trimEnd()
          truncated = true
        }
        selected.unshift(`${prefix}${body}`)
        remaining -= prefix.length + body.length + 2
      }
      const more = snapshot.hasMore === true
      let text = selected.join('\n\n')
      if (more || truncated) {
        const note = more ? '（当前对话只读取了最近一部分，更早的内容没有展开。）' : '（上下文过长，只保留了最近的内容。）'
        text = `${text ? `${text}\n\n` : ''}${note}`
      }
      return { text, messageCount: messages.length, hasMore: more, truncated }
    },

    /** Host workspaces available as execution locations. */
    async listWorkspaces() {
      const workspaces = service('workspaces')
      const list = workspaces && workspaces.list
      if (!list || typeof list.getSnapshot !== 'function') return []
      const snapshot = list.getSnapshot()
      const items = Array.isArray(snapshot && snapshot.items) ? snapshot.items : []
      return items.map(item => ({ workspaceId: item.workspaceId, title: item.title, path: item.path }))
    },

    /** Host home directory (default parent for a new project). */
    async getHomeDirectory() {
      const uiWorkspace = uiWorkspaceOf()
      if (uiWorkspace && typeof uiWorkspace.listDirectory === 'function') {
        try {
          const listing = await uiWorkspace.listDirectory()
          const home = (listing && (listing.home || listing.path)) || ''
          if (home) return home
        } catch {
          /* native picker deployment: fall back to the Host route below */
        }
      }
      try {
        const payload = await api.home()
        return (payload && typeof payload.home === 'string' && payload.home) || ''
      } catch {
        return ''
      }
    },

    /** Create a directory + register it as a workspace (new project). */
    async createProject(input = {}) {
      const parentPath = String(input.parentPath || '').trim().replace(/[\\/]+$/, '')
      const name = String(input.name || '').trim().replace(/^[\\/]+/, '')
      if (!parentPath) throw new Error('请填写项目所在目录')
      if (!name) throw new Error('请填写项目名')
      if (/[\\/]/.test(name)) throw new Error('项目名不能包含路径分隔符')
      let resolved = ''
      const uiWorkspace = uiWorkspaceOf()
      if (uiWorkspace && typeof uiWorkspace.createDirectory === 'function') {
        try {
          const created = await uiWorkspace.createDirectory(parentPath, name)
          if (typeof created === 'string' && created.length > 0) resolved = created
        } catch {
          /* native picker deployment: create the directory through the Host route below */
        }
      }
      if (!resolved) {
        const payload = await api.createProjectDir({ parentPath, name })
        resolved = payload && typeof payload.path === 'string' ? payload.path : ''
      }
      if (!resolved) throw new Error('创建项目目录失败，请换个目录名重试')
      const workspaces = service('workspaces')
      if (!workspaces || typeof workspaces.create !== 'function') throw new Error('工作区服务尚未就绪')
      const workspace = await workspaces.create({ path: resolved })
      const workspaceId = workspace && (workspace.workspaceId ?? workspace.id)
      if (!workspaceId) throw new Error('项目已创建，但没有拿到工作区标识')
      return { workspaceId, path: resolved }
    },

    /**
     * Send an adjusted brief back into the conversation that is already on
     * screen, then keep the user there. Nothing is created or navigated to.
     * @returns {Promise<{ sessionId: string, sent: true }>}
     */
    async executeFollowUp(brief, options = {}) {
      const sessionId = options.sessionId
      if (!sessionId) throw new Error('当前对话不存在，无法发送后续安排')
      const sessions = service('sessions')
      if (!sessions || typeof sessions.using !== 'function') {
        throw new Error('会话服务尚未就绪，请稍后重试')
      }
      const prompt = briefToFollowUpPrompt(brief, options.document)
      await sessions.using(sessionId, { source: 'task-interview-followup' }, async reference => {
        const result = await reference.binding.session.prompt(
          [{ type: 'text', text: prompt }],
          'queue',
          options.signal,
        )
        if (result && result.ok === false) {
          throw new Error(result.error && result.error.message ? result.error.message : '发送后续安排失败')
        }
      })
      return { sessionId, sent: true }
    },

    /**
     * Create a Session in the chosen workspace (default workspace when omitted),
     * instruct it to execute the requirement, and reveal it.
     * @returns {Promise<{ sessionId: string }>}
     */
    async executeBrief(brief, transcript, options = {}) {
      const sessions = service('sessions')
      if (!sessions || typeof sessions.create !== 'function') throw new Error('会话服务尚未就绪，请稍后重试')
      const prompt = briefToExecutionPrompt(brief, options.document)
      const createOptions = {}
      if (options.workspaceId) createOptions.workspaceId = options.workspaceId
      const sessionId = await sessions.create(createOptions)
      await sessions.using(sessionId, { source: 'task-interview' }, async reference => {
        await reference.binding.session.prompt([{ type: 'text', text: prompt }], 'queue')
      })
      const layout = service('layout')
      if (layout && typeof layout.selectPanel === 'function') layout.selectPanel(null)
      // Navigation lives on the uiWorkspace capability (UiWorkspaceService), not on the
      // pure workspace-controller service; prefer it and fall back to the ctx property.
      const uiWorkspace = uiWorkspaceOf()
      if (uiWorkspace && typeof uiWorkspace.openSession === 'function') {
        try {
          uiWorkspace.openSession(sessionId)
        } catch (error) {
          console.warn('[task-interview] openSession failed:', error)
        }
      }
      return { sessionId }
    },
  }
}
