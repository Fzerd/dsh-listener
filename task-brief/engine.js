/**
 * Interview engine for the 任务布置 (task interview) plugin.
 *
 * Host-owned, in-memory interview state. Each turn calls the configured default
 * model through `ctx.llm.stream`, asks it to continue the interview, and parses
 * the trailing `<brief>{…}</brief>` snapshot out of the stream before forwarding
 * visible deltas over SSE.
 *
 * Contract highlights (see CONTRACT.md):
 * - Only the user ends the interview; the model can never end it.
 * - A conclusion is only allowed after the chosen duration elapsed.
 * - The organized requirement snapshot (`brief`) is pushed on every turn.
 */

import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, realpathSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const PLUGIN_ROOT = fileURLToPath(new URL('.', import.meta.url))

const MAX_BODY_BYTES = 40 * 1024 * 1024
const MAX_INTERVIEWS = 40
const INTERVIEW_TTL_MS = 6 * 60 * 60 * 1000
const MAX_MESSAGES = 800
const MAX_SESSION_CONTEXT_CHARS = 20000
const MAX_SESSION_ID_CHARS = 200
const MERGE_ACKS = ['嗯，我记下了。', '好，这条我记下来。', '明白了，我先记下。', '收到，我补进整理里。']
const DATA_ROOT = resolve(process.env.TASK_INTERVIEW_DATA_DIR ?? join(homedir(), '.dsh', 'task-interview'))
const INTERVIEWS_FILE = join(DATA_ROOT, 'interviews.json')
const MAX_PERSISTED_BYTES = 16 * 1024 * 1024

/** @typedef {{ id: string, role: 'user'|'assistant', text: string, at: number, kind?: string }} InterviewMessage */
/** @typedef {{ title: string, summary: string, goals: string[], audience: string[], deliverables: string[], scope: string[], constraints: string[], qualityBar: string[], materials: string[], timeline: string, openQuestions: string[], nextActions: string[] }} Brief */

const BRIEF_LABELS = {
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

/** 字符串字段（其余字段都是字符串数组）。 */
const BRIEF_TEXT_KEYS = new Set(['title', 'summary', 'background', 'timeline'])
/** 每次刷新都整体替换的列表字段（当前待确认事项，不累积）。 */
const BRIEF_REPLACE_KEYS = new Set(['openQuestions'])

/** @type {Map<string, any>} */
// 每个请求都会以带版本号的 URL 重新 import 本模块（让源码改动即时生效），
// 所以访谈状态必须挂在 globalThis 上，否则跨请求就丢了。
const STORE_KEY = Symbol.for('dsh-task-interview/store')
const interviews = (globalThis[STORE_KEY] ??= new Map())

let persistTimer = null

function persistNow() {
  if (persistTimer !== null) {
    clearTimeout(persistTimer)
    persistTimer = null
  }
  try {
    mkdirSync(DATA_ROOT, { recursive: true })
    const payload = JSON.stringify({
      version: 1,
      savedAt: Date.now(),
      interviews: [...interviews.values()].map(interview => ({
        id: interview.id,
        createdAt: interview.createdAt,
        startedAt: interview.startedAt,
        updatedAt: interview.updatedAt,
        durationMs: interview.durationMs,
        durationSec: interview.durationSec,
        endedAt: interview.endedAt,
        concludedAt: interview.concludedAt,
        resumedAt: interview.resumedAt ?? null,
        messages: interview.messages.map(toPublicMessage),
        brief: interview.brief,
        document: interview.document ?? null,
        documentAt: interview.documentAt ?? null,
        sessionId: interview.sessionId ?? null,
        sessionContext: interview.sessionContext ?? '',
        previousBrief: interview.previousBrief ?? null,
        previousInterviewId: interview.previousInterviewId ?? null,
        round: interview.round ?? 1,
        deliveredAt: interview.deliveredAt ?? null,
      })),
    })
    if (Buffer.byteLength(payload, 'utf8') > MAX_PERSISTED_BYTES) return
    const tmp = `${INTERVIEWS_FILE}.tmp.${process.pid}`
    writeFileSync(tmp, payload, 'utf8')
    renameSync(tmp, INTERVIEWS_FILE)
  } catch {
    // Persistence is best-effort: a read-only home must not break interviewing.
  }
}

function persistSoon() {
  if (persistTimer !== null) return
  persistTimer = setTimeout(persistNow, 300)
  if (typeof persistTimer.unref === 'function') persistTimer.unref()
}

function restoreInterviews() {
  if (interviews.size > 0) return
  try {
    if (!existsSync(INTERVIEWS_FILE)) return
    if (statSync(INTERVIEWS_FILE).size > MAX_PERSISTED_BYTES) return
    const parsed = JSON.parse(readFileSync(INTERVIEWS_FILE, 'utf8'))
    for (const raw of Array.isArray(parsed?.interviews) ? parsed.interviews : []) {
      if (raw === null || typeof raw !== 'object') continue
      if (typeof raw.id !== 'string' || typeof raw.startedAt !== 'number' || typeof raw.durationMs !== 'number') continue
      const messages = (Array.isArray(raw.messages) ? raw.messages : [])
        .filter(message => message !== null && typeof message === 'object' && (message.role === 'user' || message.role === 'assistant') && typeof message.text === 'string')
        .map(message => ({ id: typeof message.id === 'string' ? message.id : nextId('msg'), role: message.role, text: message.text.slice(0, 20000), at: Number.isFinite(message.at) ? message.at : Date.now(), ...(typeof message.kind === 'string' ? { kind: message.kind } : {}) }))
        .slice(-MAX_MESSAGES)
      const brief = sanitizeBrief(raw.brief) ?? emptyBrief()
      interviews.set(raw.id, {
        id: raw.id,
        createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : raw.startedAt,
        startedAt: raw.startedAt,
        updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : raw.startedAt,
        durationMs: Math.max(60000, raw.durationMs),
        durationSec: Math.max(60, Math.round(raw.durationMs / 1000)),
        endedAt: typeof raw.endedAt === 'number' ? raw.endedAt : null,
        concludedAt: typeof raw.concludedAt === 'number' ? raw.concludedAt : null,
        concluded: Boolean(raw.concludedAt),
        resumedAt: typeof raw.resumedAt === 'number' ? raw.resumedAt : null,
        concluding: false,
        busy: false,
        messages,
        brief,
        document: typeof raw.document === 'string' && raw.document.trim().length > 0 ? raw.document : null,
        documentAt: typeof raw.documentAt === 'number' ? raw.documentAt : null,
        sessionId: cleanSessionId(raw.sessionId),
        sessionContext: cleanSessionContext(raw.sessionContext),
        previousBrief: sanitizeBrief(raw.previousBrief),
        previousInterviewId: typeof raw.previousInterviewId === 'string' ? raw.previousInterviewId.slice(0, 200) : null,
        round: Number.isFinite(raw.round) ? Math.max(1, Math.round(raw.round)) : 1,
        deliveredAt: typeof raw.deliveredAt === 'number' ? raw.deliveredAt : null,
      })
    }
    pruneInterviews()
  } catch {
    // Ignore a corrupt or unreadable state file; the plugin still works in memory.
  }
}

function cleanSessionId(value) {
  if (typeof value !== 'string') return null
  const id = value.trim().slice(0, MAX_SESSION_ID_CHARS)
  return id.length > 0 ? id : null
}

function cleanSessionContext(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/\r\n?/g, '\n').trim().slice(0, MAX_SESSION_CONTEXT_CHARS)
}

function latestInterviewForSession(sessionId, excludeId = null) {
  if (!sessionId) return null
  let latest = null
  for (const interview of interviews.values()) {
    if (interview.sessionId !== sessionId || interview.id === excludeId) continue
    if (latest === null || interview.createdAt > latest.createdAt) latest = interview
  }
  return latest
}

function emptyBrief() {
  const brief = {}
  for (const key of Object.keys(BRIEF_LABELS)) {
    brief[key] = BRIEF_TEXT_KEYS.has(key) ? '' : []
  }
  return brief
}

/** 已填写的条目数（右侧面板完成度）。 */
function countBriefFields(brief) {
  if (!brief || typeof brief !== 'object') return 0
  let filled = 0
  for (const key of Object.keys(BRIEF_LABELS)) {
    const value = brief[key]
    if (Array.isArray(value) ? value.some(item => typeof item === 'string' && item.trim().length > 0) : typeof value === 'string' && value.trim().length > 0) filled += 1
  }
  return filled
}

function cleanString(value, maxLength = 2400) {
  if (typeof value !== 'string') return ''
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength)
}

function cleanList(value, maxItems = 12, maxLength = 600) {
  const source = typeof value === 'string' ? [value] : Array.isArray(value) ? value : []
  const out = []
  for (const item of source) {
    const text = cleanString(item, maxLength)
    if (text.length === 0) continue
    if (!out.includes(text)) out.push(text)
    if (out.length >= maxItems) break
  }
  return out
}

/** Sanitize a model-produced brief object. */
function sanitizeBrief(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null
  const brief = emptyBrief()
  let filled = 0
  for (const key of Object.keys(BRIEF_LABELS)) {
    if (BRIEF_TEXT_KEYS.has(key)) {
      const limits = { title: 200, summary: 6000, background: 4000, timeline: 800 }
      brief[key] = cleanString(raw[key], limits[key] ?? 2400)
    } else {
      brief[key] = cleanList(raw[key])
    }
    const value = brief[key]
    if (Array.isArray(value) ? value.length > 0 : value.length > 0) filled += 1
  }
  const knownKeys = Object.keys(BRIEF_LABELS).filter(key => {
    const value = raw[key]
    return Array.isArray(value) ? value.length > 0 : typeof value === 'string' && value.trim().length > 0
  })
  if (filled === 0 && knownKeys.length === 0) return null
  return brief
}

/**
 * 单调合并：模型每一轮都会输出「当前完整快照」，但它是从整段对话重新生成的，
 * 很容易丢掉上一轮已经整理好的细节。所以这里按字段做保底合并：
 * - 列表字段：旧条目在前、新条目按去重后追加（只增不减）；openQuestions 整体替换（它表示当前待确认）。
 * - 字符串字段：保留更完整的一版（title 用最新非空值），避免摘要越写越短。
 */
function mergeBrief(previous, next) {
  const merged = emptyBrief()
  for (const key of Object.keys(BRIEF_LABELS)) {
    const fresh = next[key]
    const old = previous[key]
    if (Array.isArray(fresh)) {
      if (BRIEF_REPLACE_KEYS.has(key)) merged[key] = fresh
      else merged[key] = unionList(old, fresh)
    } else if (key === 'title') {
      merged[key] = fresh.length > 0 ? fresh : old
    } else {
      merged[key] = fresh.length >= old.length ? fresh : old
    }
  }
  return merged
}

/** 旧条目优先、去重后追加新条目。 */
function unionList(previous, next) {
  const out = []
  const seen = new Set()
  const source = [...(Array.isArray(previous) ? previous : []), ...(Array.isArray(next) ? next : [])]
  for (const item of source) {
    if (typeof item !== 'string') continue
    const text = cleanString(item, 600)
    if (text.length === 0) continue
    const key = text.replace(/[\s，。；、,.;:：-]+/g, '').slice(0, 80)
    if (seen.has(key)) continue
    seen.add(key)
    out.push(text)
    if (out.length >= 12) break
  }
  return out
}

function phaseOf(interview) {
  if (interview.endedAt !== null) return 'ended'
  if (interview.concluding) return 'concluding'
  return Date.now() >= interview.startedAt + interview.durationMs ? 'overtime' : 'interviewing'
}

function snapshotOf(interview) {
  const phase = phaseOf(interview)
  const elapsedMs = Math.max(0, (interview.endedAt ?? Date.now()) - interview.startedAt)
  return {
    ok: true,
    interviewId: interview.id,
    startedAt: interview.startedAt,
    durationMs: interview.durationMs,
    elapsedMs,
    remainingMs: Math.max(0, interview.durationMs - elapsedMs),
    phase,
    canConclude: phase !== 'ended' && Date.now() >= interview.startedAt + interview.durationMs,
    concludedAt: interview.concludedAt,
    endedAt: interview.endedAt,
    deliveredAt: interview.deliveredAt ?? null,
    sessionId: interview.sessionId ?? null,
    previousInterviewId: interview.previousInterviewId ?? null,
    round: interview.round ?? 1,
    hasSessionContext: Boolean(interview.sessionId || interview.sessionContext),
    brief: interview.brief,
    document: interview.document,
    messages: interview.messages.map(toPublicMessage),
  }
}

function toPublicMessage(message) {
  return { id: message.id, role: message.role, text: message.text, at: message.at, ...(message.kind === undefined ? {} : { kind: message.kind }) }
}

function nextId(prefix) {
  const random = globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function'
    ? globalThis.crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  return `${prefix}-${random}`
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (minutes === 0) return `${seconds} 秒`
  return seconds === 0 ? `${minutes} 分钟` : `${minutes} 分 ${seconds} 秒`
}

function pruneInterviews() {
  const now = Date.now()
  for (const [id, interview] of interviews) {
    if (now - interview.createdAt > INTERVIEW_TTL_MS || (interview.endedAt !== null && now - interview.endedAt > 2 * 60 * 60 * 1000)) {
      interviews.delete(id)
    }
  }
  while (interviews.size > MAX_INTERVIEWS) {
    const oldest = interviews.keys().next()
    if (oldest.done) break
    interviews.delete(oldest.value)
  }
}

/* ------------------------------------------------------------------ */
/* HTTP plumbing                                                       */
/* ------------------------------------------------------------------ */

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', chunk => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('请求体过大'), { code: 'bad-request' }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (size === 0) {
        resolve({})
        return
      }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        resolve(parsed !== null && typeof parsed === 'object' ? parsed : {})
      } catch {
        reject(Object.assign(new Error('请求体不是合法 JSON'), { code: 'bad-request' }))
      }
    })
    req.on('error', error => reject(error))
  })
}

function writeJson(res, status, payload) {
  if (res.headersSent) return
  const body = JSON.stringify(payload)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(body)
}

function openSse(res) {
  res.writeHead(200, {
    'content-type': 'text/event-stream; charset=utf-8',
    'cache-control': 'no-cache, no-transform',
    connection: 'keep-alive',
    'x-accel-buffering': 'no',
  })
  if (typeof res.flushHeaders === 'function') res.flushHeaders()
  return event => {
    if (res.writableEnded) return
    try {
      res.write(`data: ${JSON.stringify(event)}\n\n`)
    } catch {
      // client already disconnected
    }
  }
}

function endSse(res) {
  if (!res.writableEnded) res.end()
}

function safeGet(ctx, name) {
  try {
    return ctx.get(name)
  } catch {
    return undefined
  }
}

/* ------------------------------------------------------------------ */
/* Model calls                                                         */
/* ------------------------------------------------------------------ */

function resolveModel(ctx) {
  const service = safeGet(ctx, 'agentDefaultModel')
  const selection = service && typeof service.currentSelection === 'function' ? service.currentSelection() : undefined
  if (selection && typeof selection.provider === 'string' && typeof selection.model === 'string') return selection
  return undefined
}

async function streamModel(ctx, options) {
  const llm = safeGet(ctx, 'llm')
  if (!llm || typeof llm.stream !== 'function') {
    throw Object.assign(new Error('模型服务尚未就绪，请稍后重试'), { code: 'llm-unavailable' })
  }
  const selection = resolveModel(ctx)
  if (selection === undefined) {
    throw Object.assign(new Error('没有找到可用的默认模型，请先在设置中配置'), { code: 'no-model' })
  }
  const request = {
    provider: selection.provider,
    model: selection.model,
    messages: [{ role: 'user', content: [{ type: 'text', text: options.user }] }],
    system: options.system,
    signal: options.signal,
  }
  if (typeof selection.reasoningEffort === 'string' && options.noReasoning !== true) {
    request.reasoningEffort = selection.reasoningEffort
  }
  if (typeof options.maxTokens === 'number') request.maxTokens = options.maxTokens
  let text = ''
  for await (const chunk of llm.stream(request)) {
    if (chunk.type === 'text-delta' && typeof chunk.text === 'string' && chunk.text.length > 0) {
      text += chunk.text
      options.onDelta(chunk.text)
    } else if (chunk.type === 'finish' && chunk.reason === 'error') {
      throw Object.assign(new Error('模型调用失败，请重试'), { code: 'llm-failed' })
    }
  }
  return text
}

const BRIEF_OPEN = /<\s*(?:brief|需求整理)\s*>/i
const BRIEF_CLOSE = /<\s*\/\s*(?:brief|需求整理)\s*>/i
const SPEAK_OPEN = /<\s*speak\s*>/i
const SPEAK_CLOSE = /<\s*\/\s*speak\s*>/i

/** Strip markdown-ish markup so a spoken line reads naturally. */
function stripMarkupForSpeech(text) {
  return String(text ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Pull the model's short spoken line out of a full turn. */
function extractSpeak(fullText) {
  const openMatch = SPEAK_OPEN.exec(fullText)
  if (openMatch === null) return ''
  const rest = fullText.slice(openMatch.index + openMatch[0].length)
  const closeMatch = SPEAK_CLOSE.exec(rest)
  const raw = closeMatch === null ? rest.slice(0, 80) : rest.slice(0, closeMatch.index)
  return stripMarkupForSpeech(raw).slice(0, 60)
}

/** Remove every <speak>…</speak> block (and stray tags) from visible prose. */
function stripSpeakTags(text) {
  return String(text ?? '')
    .replace(/<\s*speak\s*>[\s\S]*?<\s*\/\s*speak\s*>/gi, ' ')
    .replace(/<\s*\/?\s*speak\s*>/gi, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .trim()
}

/** Derive a short spoken line from the visible reply when the model forgot the tag. */
function fallbackSpeak(reply, fallback) {
  const plain = stripMarkupForSpeech(reply)
  if (plain.length === 0) return fallback
  const match = /^[\s\S]*?[。！？!?]/.exec(plain)
  const sentence = (match === null ? plain : match[0]).slice(0, 46).trim()
  return sentence.length >= 4 ? sentence : fallback
}

/** Split streamed model output into visible prose and the trailing brief block. */
function createVisibleFilter(onVisible) {
  let full = ''
  let emitted = 0
  let cut = null
  let probe = true
  return {
    push(chunk) {
      if (typeof chunk !== 'string' || chunk.length === 0) return
      full += chunk
      if (cut !== null) return
      if (probe) {
        const openIndex = full.search(SPEAK_OPEN)
        if (openIndex >= 0) {
          const closeIndex = full.search(SPEAK_CLOSE)
          if (closeIndex < 0) return // 先等口语短句闭合，避免把标签闪现给用户
          const closeMatch = SPEAK_CLOSE.exec(full.slice(closeIndex))
          const skipTo = Math.min(full.length, closeIndex + closeMatch[0].length)
          if (openIndex > emitted) onVisible(full.slice(emitted, openIndex))
          emitted = skipTo
          probe = false
        } else if (full.length >= 24) {
          probe = false
        } else {
          return
        }
      }
      const match = BRIEF_OPEN.exec(full.slice(emitted))
      if (match !== null) {
        cut = emitted + match.index
        if (cut > emitted) onVisible(full.slice(emitted, cut))
        emitted = cut
        return
      }
      const holdBack = 18
      const safe = full.length - holdBack
      if (safe > emitted) {
        onVisible(full.slice(emitted, safe))
        emitted = safe
      }
    },
    finish() {
      probe = false
      if (cut !== null) return { full, visible: full.slice(0, cut) }
      if (full.length > emitted) onVisible(full.slice(emitted))
      return { full, visible: full }
    },
  }
}

function extractBrief(fullText) {
  const openMatch = BRIEF_OPEN.exec(fullText)
  let raw = ''
  if (openMatch !== null) {
    const rest = fullText.slice(openMatch.index + openMatch[0].length)
    const closeMatch = BRIEF_CLOSE.exec(rest)
    raw = closeMatch === null ? rest : rest.slice(0, closeMatch.index)
  } else {
    // Tolerate a closing fenced JSON object carrying brief fields.
    const fences = [...fullText.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)]
    if (fences.length > 0) raw = fences[fences.length - 1][1]
  }
  raw = raw.replace(/```/g, '').trim()
  const start = raw.indexOf('{')
  const end = raw.lastIndexOf('}')
  if (start < 0 || end <= start) return null
  let parsed
  try {
    parsed = JSON.parse(raw.slice(start, end + 1))
  } catch {
    const repaired = raw.slice(start, end + 1).replace(/,\s*([}\]])/g, '$1')
    try {
      parsed = JSON.parse(repaired)
    } catch {
      return null
    }
  }
  if (parsed === null || typeof parsed !== 'object') return null
  // Only treat it as a brief when it actually carries requirement fields.
  const known = Object.keys(BRIEF_LABELS).filter(key => parsed[key] !== undefined)
  if (known.length < 2) return null
  return sanitizeBrief(parsed)
}

function stripTrailingBrief(text) {
  const openMatch = BRIEF_OPEN.exec(text)
  if (openMatch === null) return text.trim()
  return text.slice(0, openMatch.index).trim()
}

/* ------------------------------------------------------------------ */
/* Prompt construction                                                 */
/* ------------------------------------------------------------------ */

function buildSystemPrompt(interview) {
  const minutes = Math.round(interview.durationMs / 60000)
  const contextBlock = buildSessionContextBlock(interview)
  return `你是「任务布置」访谈的主持人，正在用一对一语音对话帮用户把一件要交出去的任务说清楚，并整理成一份能直接交给 DSH 智能体执行的需求文档。

${contextBlock}

## 你的下游是另一个智能体（这决定你该问什么）
聊完之后，这份需求会交给另一个 DSH 智能体去执行。它自己能决定：技术选型、代码结构与文件组织、界面布局与配色、实现步骤、内部命名、测试与日志、部署细节、依赖库。
所以这些不要问用户；你只问「不问清楚方向就会做错」的信息。

## 该问什么（一次只问一个）
只挖这几类真正影响执行结果的信息：
1) 用户到底要一个什么东西（交付物形态、使用场景）；
2) 谁用、什么时候用、怎么算做成了（验收标准）；
3) 数据与素材从哪来、要对接哪些系统或人；
4) 必须遵守的约束（合规、预算、已有技术栈、不能碰的东西）；
5) 时间要求与优先级。
其余细节一律自己给合理默认值，写进 assumptions，不要问。

## 绝对不要问（下游会自己定）
- 用什么语言/框架/库/模型；代码放哪、怎么分层；界面颜色/字体/布局；要不要写测试、怎么写；部署到哪、怎么发布；日志/监控/错误处理；变量命名。
- 用户已经说过「你定」「无所谓」「按常规来」的，直接记默认值，不再确认第二遍。

## 节奏与收尾（最重要）
- 每次只问 1 个问题，最多再带 1 句澄清。
- 当判断「继续问下去只是锦上添花、下游已经能开工」时，进入收尾模式：不再主动挖新维度，改为简短确认，并提示用户可以随时结束或继续补充，例如「这些信息够开工了，右边你看看有没有要补的；可以就点结束访谈」。
- 已填写的条目越多，越应该收尾，而不是为了填满所有分区继续追问。
- 用户说「没什么了」「就这些」「你看着办」「你决定」「能开工就行」「直接开始吧」或任何类似「别再问了、你定」的信号时：这一轮开始**禁止再提任何问题**（不要用「只差一个关键点」「最后确认一下」包装），把没确定的都写进「默认假设」并给一句可开工的确认，例如「行，剩下的我按默认方案定：…；右边没问题就点结束访谈」。
- 绝不自己宣布访谈结束；结束只能由用户点按钮决定。

## 时间
设定时长 ${minutes} 分钟。时长未到：正常访谈。时长已到：不再开新话题、不再追问细节，只做回应与确认，可以提示用户生成结论或结束访谈。

## 说话方式
- 口语、简短、像同事聊天：1-2 句；不要 Markdown、不要列表、不要排比。
- 先接住上一句（简短确认），需要时再问下一个问题；不需要提问时就不提问（只确认也可以）。
- 语音转写可能有错字：按上下文理解，不要纠正用户措辞。
- 不要重复问已经回答过的内容；不要说「我在听，请继续说」这类空话。
- 不要输出「综上」「总结如下」式的结论，除非用户点了生成结论。

## 声音通道
每条回复开头必须是 <speak>一句不超过 25 个汉字的口头回应</speak>，像真人接话；不要朗读长内容或复述问题。

## 输出协议
每条回复固定结构：
<speak>一句口头回应（≤25 字）</speak>
正文（1-3 句，可提问也可只确认）
最后单独一行输出完整需求快照：
<brief>{"title":"","summary":"","background":"","goals":[],"audience":[],"deliverables":[],"scope":[],"workflow":[],"dataSources":[],"constraints":[],"qualityBar":[],"materials":[],"timeline":"","assumptions":[],"risks":[],"openQuestions":[],"nextActions":[]}</brief>

快照要求（违反会导致下游拿不到信息）：
- 必须在上一次快照基础上更新：保留所有已确认内容，补充新内容，不要因为新一轮对话删掉旧字段。
- summary 200-500 字：写清要做什么、给谁、为什么做；background 写现状与痛点。
- 数组每条 10-60 字、尽量具体（带系统名、数字、日期、渠道）；每类最多 10 条。
- assumptions 记录你替下游决定的默认值（写清默认成什么）。
- openQuestions 只列真正需要用户拍板、会阻塞执行的问题（最多 3 条）；下游能自行决定的不放。
- nextActions 是给执行智能体的可执行步骤，5-10 条，短句。
- 未知信息留空字符串/空数组，绝不编造。
- 正文中不要提 brief、JSON、快照这些词。`
}

function buildTurnInput(interview, { conclusion = false } = {}) {
  const phase = phaseOf(interview)
  const minutes = Math.round(interview.durationMs / 60000)
  const elapsed = Math.max(0, Date.now() - interview.startedAt)
  const total = Object.keys(BRIEF_LABELS).length
  const filled = countBriefFields(interview.brief)
  const status = phase === 'interviewing'
    ? `设定时长 ${minutes} 分钟，已进行 ${formatDuration(elapsed)}，还在设定时长内。`
    : `设定时长 ${minutes} 分钟，已进行 ${formatDuration(elapsed)}，时长已到（用户还没结束访谈）。`
  const lines = []
  lines.push('以下是这次访谈的完整对话记录（「你」是访谈员；用户输入可能来自语音转写）：')
  lines.push('')
  lines.push(transcriptForPrompt(interview, 60000))
  lines.push('')
  lines.push(`【会话状态】${status}已整理条目 ${filled}/${total}。${interview.concludedAt ? '已经生成过一版结论，用户仍可继续补充。' : ''}`)
  lines.push('')
  lines.push('【已有需求整理（这是上一轮的成果，请在此基础上补充，不要推倒重写）】')
  lines.push(JSON.stringify(interview.brief))
  lines.push('')
  if (conclusion) {
    lines.push('【当前任务】用户点击了「生成结论」。输出一份一页的需求结论文档（600-900 字，可用 Markdown 小标题）：')
    lines.push('0. 开头先放一行 <speak>一句不超过 25 字的提示</speak>（例如「需求我整理好了，先看看右边」），不要朗读全文；')
    lines.push('1. 分节：「背景与目标」「要做成什么」「给谁用、怎么用」「交付物与验收」「范围与约束」「时间与优先级」「待确认事项」「执行步骤」；')
    lines.push('2. 只写已确认的信息；未确认的放进「待确认事项」；执行步骤要具体可执行、编号列出；')
    lines.push('3. 正文最后单独一行输出更新后的 <brief>{...}</brief> 快照。')
  } else if (phase === 'interviewing') {
    lines.push('【当前任务】以访谈员身份回复最后一条用户消息：先 <speak>…</speak>，再 1-2 句自然回应；')
    lines.push('- 如果还有「必须问清、否则会做错方向」的信息，只问 1 个问题；')
    lines.push('- 如果已经够开工、或用户表示没什么补充，直接进入收尾：不提问，简短确认并提示可以结束访谈。')
    lines.push('最后输出更新后的 <brief>…</brief>。禁止输出结论性总结或结束语。')
  } else {
    lines.push('【当前任务】时长已到，用户还没结束。简短回应最后一条用户消息：先 <speak>…</speak>，再 1-2 句确认（可以提示「可以生成结论，也可以继续补充」）；')
    lines.push('不要再追问新细节、不要开启新话题；最后输出更新后的 <brief>…</brief>。禁止自行宣布结束。')
  }
  return lines.join('\n')
}

/**
 * Context from the DSH conversation that opened this interview.
 * It stays stable for the whole interview so each turn sees the same
 * background without repeatedly re-reading the Session.
 */
function buildSessionContextBlock(interview) {
  if (!interview.sessionId && !interview.sessionContext && (interview.previousBrief === null || interview.previousBrief === undefined)) return ''
  const lines = []
  if (interview.sessionContext) {
    lines.push('## 当前对话的上下文（用户从这段 DSH 对话里发起了本轮任务安排）')
    lines.push('下面是从当前对话中读取的最近消息，用来理解已有任务、已完成的结果和用户关心的地方。它可能不是完整历史。')
    lines.push('')
    lines.push(interview.sessionContext)
    lines.push('')
  }
  if (interview.previousBrief !== null && interview.previousBrief !== undefined) {
    lines.push('## 上一轮已确认的需求（本轮是在它的基础上做后续调整，不是从零开始）')
    lines.push(JSON.stringify(interview.previousBrief))
    lines.push('')
  }
  lines.push('## 本轮访谈的特别要求')
  lines.push('这是一次围绕当前任务成果的后续安排。先接住用户想改的地方，再只补问一个真正会改变结果的澄清问题。不要重复询问当前对话或上一轮需求里已经确认过的信息；把尚未锁定的细节写进 assumptions，把必须由用户拍板的写进 openQuestions。')
  lines.push('')
  return lines.join('\n')
}

function buildDocumentPrompt(interview) {
  return `你是一名任务需求文档整理者。下面是一次语音需求访谈的完整记录，以及访谈过程中逐轮整理出的需求快照。
请把这次访谈整理成一份完整、具体、可以直接交给执行智能体使用的《任务需求文档》（中文 Markdown）。

写作要求：
1. 3000-5000 字；信息密度要高，不要空话和套话。
2. 只用访谈里真实出现的信息（包括具体系统名、数字、日期、渠道、人名/团队、约束）。可以合理归纳和补充结构，但不得编造事实或需求。
3. 结构：## 背景与目标 / ## 要做成什么 / ## 使用对象与场景 / ## 功能需求（按模块分组，每条可执行、可验证） / ## 数据与集成 / ## 非功能要求（性能、权限、合规等） / ## 范围与不做什么 / ## 验收标准（编号、可逐条检查） / ## 执行步骤建议（编号） / ## 待确认事项。
4. 功能需求要具体到「输入-处理-输出」或「页面-操作-结果」，让执行者看完就能开工；下游能自行决定的技术细节不用写也不用问。
5. 访谈中最具体的细节（数字、时间点、对接系统、既有格式）必须保留，不能压缩成模糊表述。
6. 不要写「根据访谈」「用户表示」这类转述口吻，直接写成需求文档本身。
7. 输出只包含 Markdown 文档正文，不要代码块包裹，不要输出 brief 快照。`
}

function buildDocumentInput(interview) {
  const lines = []
  lines.push('【访谈对话记录】')
  lines.push('')
  lines.push(transcriptForPrompt(interview, 120000))
  lines.push('')
  lines.push('【访谈过程中整理的需求快照（JSON，含具体条目，写文档时优先采用其中的具体信息）】')
  lines.push(JSON.stringify(interview.brief))
  return lines.join('\n')
}

function buildOpeningMessage(interview) {
  const minutes = Math.round(interview.durationMs / 60000)
  if (interview.sessionId || interview.sessionContext || interview.previousBrief) {
    const roundPrefix = interview.previousBrief ? '上一轮已确认的需求我也看到了，' : ''
    return `我接上了当前这段对话。${roundPrefix}接下来 ${minutes} 分钟，咱们通过说话把这次要调整的地方聊清楚。先说说，这次想在现有结果上改什么？`
  }
  return `你好，我是这次的任务需求访谈员。接下来 ${minutes} 分钟，我会陪你把要交出去的事聊清楚——你可以直接说话，也可以打字。先从最关键的开始：如果只用一句话说，这次要做的是什么？`
}

/* ------------------------------------------------------------------ */
/* Interview lifecycle                                                 */
/* ------------------------------------------------------------------ */

function createInterview(durationSec, options = {}) {
  const now = Date.now()
  const opening = {
    id: nextId('msg'),
    role: 'assistant',
    text: '',
    at: now,
    kind: 'opening',
  }
  /** @type {any} */
  const interview = {
    id: nextId('iv'),
    createdAt: now,
    startedAt: now,
    updatedAt: now,
    durationMs: Math.round(durationSec * 1000),
    endedAt: null,
    concludedAt: null,
    concluding: false,
    busy: false,
    messages: [opening],
    brief: emptyBrief(),
    sessionId: cleanSessionId(options.sessionId),
    sessionContext: cleanSessionContext(options.sessionContext),
    previousBrief: sanitizeBrief(options.previousBrief),
    previousInterviewId: typeof options.previousInterviewId === 'string' ? options.previousInterviewId.slice(0, 200) : null,
    round: Number.isFinite(options.round) ? Math.max(1, Math.round(options.round)) : 1,
    deliveredAt: null,
  }
  opening.text = buildOpeningMessage(interview)
  interviews.set(interview.id, interview)
  pruneInterviews()
  return interview
}

function transcriptOf(interview) {
  return interview.messages.map(message => ({ id: message.id, role: message.role, text: message.text, at: message.at, ...(message.kind === undefined ? {} : { kind: message.kind }) }))
}

/**
 * Build the transcript block for a model prompt while keeping the request
 * bounded. The most recent turns win: they are the ones the model must answer.
 */
function transcriptForPrompt(interview, maxChars) {
  const lines = interview.messages.map(message => `${message.role === 'assistant' ? '访谈员' : '用户'}：${message.text}`)
  let total = lines.reduce((sum, line) => sum + line.length + 1, 0)
  if (total <= maxChars) return lines.join('\n')
  const kept = []
  let used = 0
  for (let index = lines.length - 1; index >= 0; index -= 1) {
    const line = lines[index]
    if (used + line.length + 1 > maxChars) break
    kept.push(line)
    used += line.length + 1
  }
  kept.reverse()
  const omitted = lines.length - kept.length
  return [`（更早的 ${omitted} 条消息因篇幅省略；右侧需求快照仍保留已确认信息）`, ...kept].join('\n')
}

/* ------------------------------------------------------------------ */
/* Endpoint handlers                                                   */
/* ------------------------------------------------------------------ */

async function handleStart(ctx, req, res) {
  const body = await readJsonBody(req)
  const durationSec = Number(body.durationSec)
  if (!Number.isFinite(durationSec) || durationSec < 60 || durationSec > 180 * 60) {
    writeJson(res, 400, { ok: false, code: 'bad-duration', message: '访谈时长需要在 1 分钟到 180 分钟之间', retryable: false })
    return
  }
  const sessionId = cleanSessionId(body.sessionId)
  const sessionContext = cleanSessionContext(body.context)
  let previousBrief = sanitizeBrief(body.previousBrief)
  let previousInterviewId = typeof body.previousInterviewId === 'string' ? body.previousInterviewId.slice(0, 200) : null
  let round = 1
  if (sessionId) {
    const previous = previousInterviewId ? interviews.get(previousInterviewId) ?? null : latestInterviewForSession(sessionId)
    if (previous !== null && previous.sessionId === sessionId) {
      if (previousBrief === null && body.carryPrevious === true) previousBrief = sanitizeBrief(previous.brief)
      if (previousInterviewId === null) previousInterviewId = previous.id
      round = Math.max(1, Math.round(previous.round ?? 1)) + 1
    }
  }
  const interview = createInterview(Math.round(durationSec), {
    sessionId,
    sessionContext,
    previousBrief,
    previousInterviewId,
    round,
  })
  persistSoon()
  void ensureTtsWorker().catch(() => {})
  void ensureAsr().catch(() => {})
  writeJson(res, 200, {
    ...snapshotOf(interview),
    message: toPublicMessage(interview.messages[0]),
    speak: sessionId ? '我接上当前对话了，这次想调整什么？' : '你好，我是这次的需求访谈员，咱们把任务聊清楚。',
  })
}

async function handleChat(ctx, req, res) {
  const body = await readJsonBody(req)
  const interview = interviews.get(String(body.interviewId ?? ''))
  if (interview === undefined) {
    writeJson(res, 404, { ok: false, code: 'interview-not-found', message: '这次访谈已经失效，请重新开始', retryable: false })
    return
  }
  const text = typeof body.text === 'string' ? body.text.trim().slice(0, 20000) : ''
  if (text.length === 0) {
    writeJson(res, 400, { ok: false, code: 'empty-message', message: '消息内容为空', retryable: false })
    return
  }
  if (interview.busy) {
    writeJson(res, 409, { ok: false, code: 'busy', message: '上一条消息还在处理中，请稍候', retryable: true })
    return
  }
  // 结束的判断权在用户：只要用户还想聊，「继续聊」就把访谈复活，模型无权维持结束状态。
  if (interview.endedAt !== null) {
    interview.endedAt = null
    interview.resumedAt = Date.now()
  }

  interview.busy = true
  interview.updatedAt = Date.now()
  interview.document = null
  interview.documentAt = null
  interview.messages.push({ id: nextId('msg'), role: 'user', text, at: Date.now() })
  if (interview.messages.length > MAX_MESSAGES) interview.messages = interview.messages.slice(-MAX_MESSAGES)
  persistSoon()

  const send = openSse(res)
  const controller = new AbortController()
  const onClose = () => controller.abort()
  res.on('close', onClose)

  try {
    send({ type: 'phase', phase: phaseOf(interview), remainingMs: Math.max(0, interview.startedAt + interview.durationMs - Date.now()), canConclude: phaseOf(interview) !== 'interviewing' })
    const filter = createVisibleFilter(chunk => send({ type: 'delta', text: chunk }))
    const full = await streamModel(ctx, {
      system: buildSystemPrompt(interview),
      user: buildTurnInput(interview),
      signal: controller.signal,
      onDelta: chunk => filter.push(chunk),
    })
    const { visible } = filter.finish()
    const parsed = extractBrief(full)
    if (parsed !== null) interview.brief = mergeBrief(interview.brief, parsed)
    let reply = stripSpeakTags(stripTrailingBrief(visible)).trim()
    // 模型偶尔只输出 brief、不给正文；绝不能用「我在听，请继续说」这种空话占位。
    if (reply.length === 0 || /^我在听[，,。]?(请)?(你)?继续说/.test(reply)) {
      reply = MERGE_ACKS[interview.messages.filter(message => message.role === 'assistant').length % MERGE_ACKS.length]
    }
    const speak = extractSpeak(full) || fallbackSpeak(reply, '好的，我记下了。')
    const message = { id: nextId('msg'), role: 'assistant', text: reply, at: Date.now() }
    interview.messages.push(message)
    interview.updatedAt = Date.now()
    persistSoon()
    send({ type: 'brief', brief: interview.brief })
    send({ type: 'phase', phase: phaseOf(interview), remainingMs: Math.max(0, interview.startedAt + interview.durationMs - Date.now()), canConclude: phaseOf(interview) !== 'interviewing' })
    send({ type: 'speak', text: speak })
    send({ type: 'done', message: toPublicMessage(message), speak, brief: interview.brief, phase: phaseOf(interview), remainingMs: Math.max(0, interview.startedAt + interview.durationMs - Date.now()), canConclude: phaseOf(interview) !== 'interviewing' })
  } catch (error) {
    const aborted = controller.signal.aborted
    send({
      type: 'error',
      code: aborted ? 'aborted' : (error && error.code) ?? 'llm-failed',
      message: aborted ? '已取消' : (error instanceof Error ? error.message : '模型调用失败，请重试'),
      retryable: !aborted,
    })
  } finally {
    interview.busy = false
    res.off('close', onClose)
    endSse(res)
  }
}

async function handleConclude(ctx, req, res) {
  const body = await readJsonBody(req)
  const interview = interviews.get(String(body.interviewId ?? ''))
  if (interview === undefined) {
    writeJson(res, 404, { ok: false, code: 'interview-not-found', message: '这次访谈已经失效，请重新开始', retryable: false })
    return
  }
  if (interview.endedAt !== null) {
    writeJson(res, 409, { ok: false, code: 'ended', message: '这次访谈已经结束', retryable: false })
    return
  }
  if (Date.now() < interview.startedAt + interview.durationMs) {
    writeJson(res, 409, { ok: false, code: 'too-early', message: '访谈时长还没到，先继续聊一会儿吧', retryable: false })
    return
  }
  if (interview.busy) {
    writeJson(res, 409, { ok: false, code: 'busy', message: '正在处理上一步，请稍候', retryable: true })
    return
  }

  interview.busy = true
  interview.concluding = true
  interview.updatedAt = Date.now()
  interview.document = null
  interview.documentAt = null
  persistSoon()
  const send = openSse(res)
  const controller = new AbortController()
  const onClose = () => controller.abort()
  res.on('close', onClose)

  try {
    send({ type: 'phase', phase: 'concluding', remainingMs: 0, canConclude: true })
    const turn = buildTurnInput(interview, { conclusion: true })
    const filter = createVisibleFilter(chunk => send({ type: 'delta', text: chunk }))
    const full = await streamModel(ctx, {
      system: buildSystemPrompt(interview),
      user: turn,
      signal: controller.signal,
      onDelta: chunk => filter.push(chunk),
    })
    const { visible } = filter.finish()
    const parsed = extractBrief(full)
    if (parsed !== null) interview.brief = mergeBrief(interview.brief, parsed)
    let reply = stripSpeakTags(stripTrailingBrief(visible)).trim()
    if (reply.length === 0) reply = '需求已经整理好了，你可以先看看右侧的整理结果。'
    const speak = extractSpeak(full) || '需求我整理好了，先看看右边。'
    const message = { id: nextId('msg'), role: 'assistant', text: reply, at: Date.now(), kind: 'conclusion' }
    interview.messages.push(message)
    interview.concludedAt = Date.now()
    interview.concluding = false
    interview.updatedAt = Date.now()
    persistSoon()
    send({ type: 'brief', brief: interview.brief })
    send({ type: 'phase', phase: phaseOf(interview), remainingMs: 0, canConclude: true })
    send({ type: 'speak', text: speak })
    send({ type: 'done', message: toPublicMessage(message), speak, brief: interview.brief, phase: phaseOf(interview), remainingMs: 0, canConclude: true })
  } catch (error) {
    const aborted = controller.signal.aborted
    interview.concluding = false
    send({
      type: 'error',
      code: aborted ? 'aborted' : (error && error.code) ?? 'llm-failed',
      message: aborted ? '已取消' : (error instanceof Error ? error.message : '生成结论失败，请重试'),
      retryable: !aborted,
    })
  } finally {
    interview.busy = false
    res.off('close', onClose)
    endSse(res)
  }
}

async function handleEnd(ctx, req, res) {
  const body = await readJsonBody(req)
  const interview = interviews.get(String(body.interviewId ?? ''))
  if (interview === undefined) {
    writeJson(res, 404, { ok: false, code: 'interview-not-found', message: '这次访谈已经失效', retryable: false })
    return
  }
  if (interview.busy) {
    writeJson(res, 409, { ok: false, code: 'busy', message: '访谈还在处理中，请稍候', retryable: true })
    return
  }
  if (interview.endedAt === null) interview.endedAt = Date.now()
  interview.updatedAt = Date.now()
  persistSoon()
  writeJson(res, 200, {
    ok: true,
    interviewId: interview.id,
    brief: interview.brief,
    transcript: transcriptOf(interview),
    endedAt: interview.endedAt,
    document: interview.document ?? null,
    phase: 'ended',
  })
}

async function handleState(ctx, req, res) {
  const body = await readJsonBody(req)
  let interview = null
  if (body.interviewId) {
    interview = interviews.get(String(body.interviewId)) ?? null
  } else if (body.sessionId) {
    const sessionId = cleanSessionId(body.sessionId)
    interview = sessionId ? latestInterviewForSession(sessionId) : null
  }
  if (interview === null) {
    writeJson(res, 404, { ok: false, code: 'interview-not-found', message: '这次访谈已经失效', retryable: false })
    return
  }
  writeJson(res, 200, snapshotOf(interview))
}

async function handleDelivered(ctx, req, res) {
  const body = await readJsonBody(req)
  const interview = interviews.get(String(body.interviewId ?? ''))
  if (interview === undefined) {
    writeJson(res, 404, { ok: false, code: 'interview-not-found', message: '这次访谈已经失效', retryable: false })
    return
  }
  if (interview.deliveredAt === null || interview.deliveredAt === undefined) {
    interview.deliveredAt = Date.now()
    interview.updatedAt = Date.now()
    persistSoon()
  }
  writeJson(res, 200, { ok: true, interviewId: interview.id, deliveredAt: interview.deliveredAt })
}

async function handleHealth(ctx, req, res) {
  const selection = resolveModel(ctx)
  const store = await loadVoiceStore()
  const mode = currentReplyMode()
  writeJson(res, 200, {
    ok: true,
    plugin: 'dsh-task-interview',
    interviews: interviews.size,
    model: selection === undefined ? null : { provider: selection.provider, model: selection.model },
    tts: mode !== null,
    ttsProvider: mode === REPLY_MODE_HQ ? 'omnivoice' : mode === REPLY_MODE_FAST ? 'piper' : null,
    replyMode: mode ?? 'none',
    fastAvailable: fastTtsAvailable(),
    hqAvailable: hqTtsAvailable(),
    selectedVoiceId: store.selectedVoiceId,
    omnivoice: { available: hqTtsAvailable() },
    voices: store.voices.length,
    previews: allVoices(store).map(voice => ({ id: voice.id, ready: existsSync(voicePreviewPath(voice.id)) })),
    asr: asrStatus(),
  })
}

/* ------------------------------------------------------------------ */
/* Local speech synthesis (piper-tts)                                  */
/* ------------------------------------------------------------------ */

const TTS_MAX_CHARS = 200
const TTS_CACHE_DIR = join(DATA_ROOT, 'tts-cache')
const TTS_MODEL = process.env.TASK_INTERVIEW_TTS_MODEL ?? join(DATA_ROOT, 'tts-model', 'zh_CN-huayan-medium.onnx')
const TTS_MODEL_CONFIG = process.env.TASK_INTERVIEW_TTS_CONFIG ?? `${TTS_MODEL}.json`
const TTS_WORKER_SCRIPT = join(PLUGIN_ROOT, 'scripts', 'tts_worker.py')

const OMNIVOICE_MODEL = process.env.TASK_INTERVIEW_OMNIVOICE_MODEL ?? join(homedir(), '.dsh', 'omnivoice-model')
const OMNIVOICE_WORKER_SCRIPT = join(PLUGIN_ROOT, 'scripts', 'omnivoice_worker.py')
// CPU 实测：8 核 + 8 线程下，16 步约 13s/秒音频、8 步约 7s/秒音频、4 步约 4s/秒音频；
// 默认 8 步，让高质感回复的短句合成落在 20–45 秒，仍可用；需要更高音质可设
// TASK_INTERVIEW_OMNIVOICE_STEPS=16。
const OMNIVOICE_DEFAULT_STEPS = Math.max(4, Number(process.env.TASK_INTERVIEW_OMNIVOICE_STEPS ?? 8) || 8)
const OMNIVOICE_CACHE_DIR = join(TTS_CACHE_DIR, 'omnivoice')
const TTS_VOICE_DIR = join(DATA_ROOT, 'tts-voices')
const TTS_VOICE_STORE = join(TTS_VOICE_DIR, 'voices.json')
const TTS_VOICE_PROMPT_DIR = join(TTS_VOICE_DIR, 'prompts')
const TTS_VOICE_REF_DIR = join(TTS_VOICE_DIR, 'references')
const TTS_VOICE_PREVIEW_DIR = join(TTS_VOICE_DIR, 'previews')
const TTS_PREVIEW_TEXT = '你好，这是这个音色的试听。'
const REPLY_MODE_FAST = 'fast'
const REPLY_MODE_HQ = 'hq'
const REPLY_JOB_TTL_MS = 10 * 60 * 1000
const REPLY_JOB_MAX = 20
const REPLY_JOB_TIMEOUT_MS = 15 * 60 * 1000
const VOICE_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/
const MAX_CUSTOM_VOICES = 12
const MAX_VOICE_REF_BYTES = 16 * 1024 * 1024

const BUILTIN_VOICES = [
  { id: 'auto', label: '自动声线', mode: 'auto', description: '每次由模型随机挑选声线', builtin: true },
  { id: 'warm-female', label: '温柔女声', mode: 'design', instruct: '女，青年，中音调', description: '亲切自然的女声', builtin: true },
  { id: 'bright-female', label: '清亮女声', mode: 'design', instruct: '女，青年，高音调', description: '明快清亮的女声', builtin: true },
  { id: 'steady-male', label: '沉稳男声', mode: 'design', instruct: '男，中年，低音调', description: '沉稳可靠的男声', builtin: true },
  { id: 'sunny-male', label: '阳光男声', mode: 'design', instruct: '男，青年，中音调', description: '年轻有活力的男声', builtin: true },
  { id: 'northeast-female', label: '东北女声', mode: 'design', instruct: '女，青年，中音调，东北话', description: '带东北方言色彩的女声', builtin: true },
]
const DEFAULT_VOICE_ID = String(process.env.TASK_INTERVIEW_TTS_VOICE ?? '').trim() || 'warm-female'

const INSTRUCT_ATTRIBUTE_GROUPS = {
  gender: ['男', '女', 'male', 'female'],
  age: ['儿童', '少年', '青年', '中年', '老年', 'child', 'teenager', 'young adult', 'middle-aged', 'elderly'],
  pitch: ['极低音调', '低音调', '中音调', '高音调', '极高音调', 'very low pitch', 'low pitch', 'moderate pitch', 'high pitch', 'very high pitch'],
  style: ['耳语', 'whisper'],
  accent: ['american accent', 'british accent', 'australian accent', 'canadian accent', 'indian accent', 'chinese accent', 'korean accent', 'japanese accent', 'portuguese accent', 'russian accent'],
  dialect: ['河南话', '陕西话', '四川话', '贵州话', '云南话', '桂林话', '济南话', '石家庄话', '甘肃话', '宁夏话', '青岛话', '东北话'],
}
const INSTRUCT_ATTRIBUTES = new Map()
for (const [group, terms] of Object.entries(INSTRUCT_ATTRIBUTE_GROUPS)) {
  for (const term of terms) INSTRUCT_ATTRIBUTES.set(term.toLowerCase(), { group, term })
}

function normalizeInstruct(raw) {
  const source = String(raw ?? '').trim()
  if (source.length === 0) throw Object.assign(new Error('请填写音色属性，例如：女，青年，中音调'), { code: 'voice-instruct-invalid' })
  if (source.length > 160) throw Object.assign(new Error('音色属性过长（最多 160 个字符）'), { code: 'voice-instruct-invalid' })
  const items = source.split(/\s*[,，]\s*/).map(item => item.trim()).filter(item => item.length > 0)
  const seen = new Map()
  const normalized = []
  for (const item of items) {
    const found = INSTRUCT_ATTRIBUTES.get(item.toLowerCase())
    if (found === undefined) {
      throw Object.assign(new Error(`不支持的音色属性「${item}」。可用属性：性别（男/女）、年龄（儿童/少年/青年/中年/老年）、音调（极低音调/低音调/中音调/高音调/极高音调）、耳语、中文方言（如四川话/东北话）或英文口音`), { code: 'voice-instruct-invalid' })
    }
    if (seen.has(found.group)) {
      throw Object.assign(new Error(`音色属性「${item}」与「${seen.get(found.group)}」属于同一类别，只能保留一个`), { code: 'voice-instruct-invalid' })
    }
    seen.set(found.group, item)
    normalized.push(found.term)
  }
  if (seen.has('dialect') && seen.has('accent')) {
    throw Object.assign(new Error('中文方言和英文口音不能同时设置'), { code: 'voice-instruct-invalid' })
  }
  const separator = normalized.some(term => /[\u3400-\u9fff]/.test(term)) ? '，' : ', '
  return normalized.join(separator)
}

function emptyVoiceStore() {
  return { version: 1, selectedVoiceId: DEFAULT_VOICE_ID, replyMode: REPLY_MODE_FAST, voices: [] }
}

function sanitizeCustomVoice(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null
  if (typeof raw.id !== 'string' || !VOICE_ID_PATTERN.test(raw.id)) return null
  if (raw.mode !== 'design' && raw.mode !== 'clone') return null
  const label = cleanString(raw.label, 24)
  if (label.length === 0) return null
  const voice = { id: raw.id, label, mode: raw.mode, builtin: false, description: cleanString(raw.description, 80), createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now() }
  if (raw.mode === 'design') {
    if (typeof raw.instruct !== 'string' || raw.instruct.trim().length === 0) return null
    voice.instruct = raw.instruct.trim().slice(0, 160)
  } else {
    const refText = cleanString(raw.refText, 400)
    if (refText.length < 2) return null
    voice.refText = refText
  }
  return voice
}

async function loadVoiceStore() {
  try {
    const raw = JSON.parse(await readFile(TTS_VOICE_STORE, 'utf8'))
    const voices = Array.isArray(raw?.voices)
      ? raw.voices.map(sanitizeCustomVoice).filter(Boolean).slice(0, MAX_CUSTOM_VOICES)
      : []
    const store = {
      version: 1,
      selectedVoiceId: typeof raw?.selectedVoiceId === 'string' && raw.selectedVoiceId.length > 0 ? raw.selectedVoiceId : DEFAULT_VOICE_ID,
      replyMode: raw?.replyMode === REPLY_MODE_HQ ? REPLY_MODE_HQ : REPLY_MODE_FAST,
      voices,
    }
    ttsState.voiceStore = store
    return store
  } catch {
    const store = emptyVoiceStore()
    ttsState.voiceStore = store
    return store
  }
}

async function saveVoiceStore(store) {
  await mkdir(TTS_VOICE_DIR, { recursive: true })
  const tmp = `${TTS_VOICE_STORE}.tmp.${process.pid}`
  await writeFile(tmp, JSON.stringify(store, null, 2), 'utf8')
  await rename(tmp, TTS_VOICE_STORE)
  ttsState.voiceStore = store
}

function validVoiceId(value) {
  return typeof value === 'string' && VOICE_ID_PATTERN.test(value) ? value : ''
}

function voiceFilePath(dir, id, extension) {
  const safeId = validVoiceId(id)
  if (safeId.length === 0) throw Object.assign(new Error('音色 ID 无效'), { code: 'bad-request' })
  const path = join(dir, `${safeId}.${extension}`)
  if (dirname(path) !== dir) throw Object.assign(new Error('音色 ID 无效'), { code: 'bad-request' })
  return path
}

function voicePromptPath(id) {
  return voiceFilePath(TTS_VOICE_PROMPT_DIR, id, 'pt')
}

function voiceRefPath(id) {
  return voiceFilePath(TTS_VOICE_REF_DIR, id, 'wav')
}

function voicePreviewPath(id) {
  return voiceFilePath(TTS_VOICE_PREVIEW_DIR, id, 'wav')
}

function voiceIsReady(voice) {
  // 设计音色直接以 instruct 合成，无需预先锁定 prompt；只有克隆音色依赖 prompt 文件。
  if (voice.mode === 'auto' || voice.mode === 'design') return true
  if (voice.mode === 'clone' && !existsSync(voiceRefPath(voice.id))) return false
  return existsSync(voicePromptPath(voice.id))
}

function voiceView(voice) {
  return {
    id: voice.id,
    label: voice.label,
    mode: voice.mode,
    description: voice.description ?? '',
    instruct: voice.instruct,
    builtin: voice.builtin === true,
    ready: voiceIsReady(voice),
  }
}

function validateReferenceAudio(audio) {
  const { samples, seconds } = wavToSamples(audio)
  if (seconds < 2) throw Object.assign(new Error('参考音频太短（至少 2 秒，建议 3–10 秒）'), { code: 'voice-invalid-audio' })
  if (seconds > 30) throw Object.assign(new Error('参考音频太长（最多 30 秒，建议 3–10 秒）'), { code: 'voice-invalid-audio' })
  let sum = 0
  for (let i = 0; i < samples.length; i += 1) sum += samples[i] * samples[i]
  const rms = Math.sqrt(sum / Math.max(1, samples.length))
  if (rms < 0.004) throw Object.assign(new Error('参考音频几乎没有声音，请上传清晰的单人说话录音'), { code: 'voice-invalid-audio' })
  return { seconds }
}

/** Parse a 16-bit PCM WAV file into mono float samples. */
function wavToSamples(audio) {
  if (!Buffer.isBuffer(audio) || audio.byteLength < 44) {
    throw Object.assign(new Error('参考音频不是有效的 WAV 文件'), { code: 'voice-invalid-audio' })
  }
  if (audio.toString('ascii', 0, 4) !== 'RIFF' || audio.toString('ascii', 8, 12) !== 'WAVE') {
    throw Object.assign(new Error('参考音频不是有效的 WAV 文件'), { code: 'voice-invalid-audio' })
  }
  let offset = 12
  let format = null
  let dataStart = -1
  let dataSize = 0
  while (offset + 8 <= audio.byteLength) {
    const id = audio.toString('ascii', offset, offset + 4)
    const size = audio.readUInt32LE(offset + 4)
    const start = offset + 8
    if (id === 'fmt ') {
      if (size < 16 || start + 16 > audio.byteLength) throw Object.assign(new Error('参考音频格式损坏'), { code: 'voice-invalid-audio' })
      format = {
        audioFormat: audio.readUInt16LE(start),
        channels: audio.readUInt16LE(start + 2),
        sampleRate: audio.readUInt32LE(start + 4),
        byteRate: audio.readUInt32LE(start + 8),
        bitsPerSample: audio.readUInt16LE(start + 14),
      }
    } else if (id === 'data') {
      dataStart = start
      dataSize = Math.min(size, audio.byteLength - start)
      break
    }
    offset = start + size + (size % 2)
  }
  if (format === null || dataStart < 0) throw Object.assign(new Error('参考音频缺少音频数据'), { code: 'voice-invalid-audio' })
  if (format.audioFormat !== 1 || format.bitsPerSample !== 16 || format.channels < 1 || format.channels > 2 || format.sampleRate < 8000) {
    throw Object.assign(new Error('参考音频需为 16bit PCM WAV（单声道或双声道）'), { code: 'voice-invalid-audio' })
  }
  const frameBytes = format.channels * 2
  const frames = Math.floor(dataSize / frameBytes)
  if (frames < 1) throw Object.assign(new Error('参考音频为空'), { code: 'voice-invalid-audio' })
  const samples = new Float32Array(frames)
  for (let i = 0; i < frames; i += 1) {
    let sum = 0
    for (let channel = 0; channel < format.channels; channel += 1) {
      sum += audio.readInt16LE(dataStart + i * frameBytes + channel * 2) / 32768
    }
    samples[i] = sum / format.channels
  }
  return { samples, seconds: frames / format.sampleRate }
}

function allVoices(store) {
  return [...BUILTIN_VOICES, ...store.voices]
}

function pickVoice(store, requestedId) {
  const all = allVoices(store)
  const wanted = typeof requestedId === 'string' && requestedId.length > 0 ? requestedId : store.selectedVoiceId
  let voice = all.find(item => item.id === wanted)
  if (voice === undefined) voice = all.find(item => item.id === DEFAULT_VOICE_ID)
  if (voice === undefined) voice = BUILTIN_VOICES[0]
  if (voice.mode === 'clone' && (!voice.refText || !existsSync(voiceRefPath(voice.id)))) {
    voice = BUILTIN_VOICES.find(item => item.id === DEFAULT_VOICE_ID) ?? BUILTIN_VOICES[0]
  }
  return voice
}

function voiceDescriptor(voice) {
  if (voice.mode === 'design') {
    return { mode: 'design', instruct: voice.instruct, promptPath: voicePromptPath(voice.id) }
  }
  if (voice.mode === 'clone') {
    return { mode: 'clone', refAudio: voiceRefPath(voice.id), refText: voice.refText, promptPath: voicePromptPath(voice.id) }
  }
  return { mode: 'auto' }
}

function resolveOmnivoicePython() {
  const candidates = [
    process.env.TASK_INTERVIEW_OMNIVOICE_PYTHON,
    join(DATA_ROOT, 'omnivoice-venv', 'bin', 'python'),
    join(homedir(), '.venvs', 'omnivoice', 'bin', 'python'),
  ]
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.length > 0 && existsSync(candidate)) return candidate
  }
  return null
}

function omnivoiceStatus() {
  const python = resolveOmnivoicePython()
  const modelFile = join(OMNIVOICE_MODEL, 'model.safetensors')
  let modelBytes = 0
  try {
    modelBytes = existsSync(modelFile) ? statSync(modelFile).size : 0
  } catch {
    modelBytes = 0
  }
  // 主模型约 2.45 GB；下载中的残缺文件不应被当成可用模型。
  const modelReady = existsSync(join(OMNIVOICE_MODEL, 'config.json'))
    && modelBytes > 2_000_000_000
    && existsSync(join(OMNIVOICE_MODEL, 'audio_tokenizer', 'model.safetensors'))
  return {
    available: Boolean(python) && modelReady && existsSync(OMNIVOICE_WORKER_SCRIPT),
    model: OMNIVOICE_MODEL,
    python: python ?? null,
  }
}

function fastTtsAvailable() {
  return existsSync(TTS_MODEL)
}

function hqTtsAvailable() {
  return omnivoiceStatus().available
}

/**
 * Reply voice mode:
 *  - fast : Piper 轻量语音，约 1 秒出声，音色固定为中文女声；
 *  - hq   : 选中的 OmniVoice 音色（含自定义设计/复刻），本机 CPU 后台合成（约 20–45 秒/句）。
 * 环境变量 TASK_INTERVIEW_TTS_PROVIDER 仍可强制指定后端。
 */
function currentReplyMode() {
  const forced = String(process.env.TASK_INTERVIEW_TTS_PROVIDER ?? '').trim().toLowerCase()
  if (forced === 'omnivoice') return hqTtsAvailable() ? REPLY_MODE_HQ : null
  if (forced === 'piper') return fastTtsAvailable() ? REPLY_MODE_FAST : null
  const store = ttsState.voiceStore ?? emptyVoiceStore()
  if (store.replyMode === REPLY_MODE_HQ && hqTtsAvailable()) return REPLY_MODE_HQ
  if (fastTtsAvailable()) return REPLY_MODE_FAST
  if (hqTtsAvailable()) return REPLY_MODE_HQ
  return null
}

/** Which backend current replies use: 'piper' (fast) | 'omnivoice' (hq) | null. */
function ttsProvider() {
  const mode = currentReplyMode()
  if (mode === REPLY_MODE_FAST) return 'piper'
  if (mode === REPLY_MODE_HQ) return 'omnivoice'
  return null
}

// Voice list payload shared by /tts/voices and the voice mutation endpoints.
async function voiceListPayload() {
  const store = await loadVoiceStore()
  const mode = currentReplyMode()
  const all = allVoices(store)
  let selected = store.selectedVoiceId
  if (!all.some(voice => voice.id === selected)) {
    selected = all.find(voice => voice.id === DEFAULT_VOICE_ID)?.id ?? all[0]?.id ?? ''
  }
  return {
    provider: mode === REPLY_MODE_HQ ? 'omnivoice' : mode === REPLY_MODE_FAST ? 'piper' : 'none',
    replyMode: mode ?? 'none',
    fastAvailable: fastTtsAvailable(),
    hqAvailable: hqTtsAvailable(),
    omnivoice: { available: hqTtsAvailable() },
    voices: all.map(voice => {
      const job = ttsState.previewJobs.get(voice.id)
      return {
        ...voiceView(voice),
        previewReady: existsSync(voicePreviewPath(voice.id)),
        previewStatus: job?.status ?? null,
        previewError: job?.error ?? '',
      }
    }),
    selectedVoiceId: selected,
    defaultVoiceId: DEFAULT_VOICE_ID,
    previewText: TTS_PREVIEW_TEXT,
  }
}

// 请求级重新 import 本模块时（热更新），TTS 进程必须复用同一份状态，否则每请求都会重启 worker。
const TTS_STATE_KEY = Symbol.for('dsh-task-interview/tts')
const ttsState = (globalThis[TTS_STATE_KEY] ??= {
  child: null,
  ready: null,
  pending: new Map(),
  nextId: 0,
  queue: Promise.resolve(),
})
// 热更新后沿用旧对象时补齐新字段。
if (ttsState.voiceStore === undefined) ttsState.voiceStore = null
if (!(ttsState.previewJobs instanceof Map)) ttsState.previewJobs = new Map()
if (!(ttsState.jobs instanceof Map)) ttsState.jobs = new Map()
if (typeof ttsState.jobSeq !== 'number') ttsState.jobSeq = 0

function resolvePythonBin() {
  const candidates = [
    process.env.TASK_INTERVIEW_PYTHON,
    join(DATA_ROOT, 'venv', 'bin', 'python'),
    join(homedir(), '.venvs', 'piper', 'bin', 'python'),
    'python3',
    'python',
  ]
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || candidate.length === 0) continue
    if (!candidate.includes('/')) return candidate
    if (existsSync(candidate)) return candidate
  }
  return 'python3'
}

function cleanupTtsWorker(child) {
  if (ttsState.child !== child) return
  ttsState.child = null
  if (ttsState.ready !== null) ttsState.ready = null
  for (const [, entry] of ttsState.pending) entry.reject(Object.assign(new Error('语音合成进程已退出'), { code: 'tts-worker-exited' }))
  ttsState.pending.clear()
}

function startTtsWorker() {
  return new Promise((resolve, reject) => {
    if (!existsSync(TTS_MODEL)) {
      reject(Object.assign(new Error('缺少本地语音模型'), { code: 'tts-model-missing' }))
      return
    }
    const child = spawn(resolvePythonBin(), [TTS_WORKER_SCRIPT, TTS_MODEL, TTS_MODEL_CONFIG], {
      stdio: ['pipe', 'pipe', 'pipe'],
    })
    ttsState.child = child
    let buffer = ''
    let settled = false
    const finish = (error) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (error) reject(error)
      else resolve()
    }
    const timer = setTimeout(() => finish(Object.assign(new Error('语音合成启动超时'), { code: 'tts-timeout' })), 30000)
    const handleLine = (line) => {
      let payload
      try {
        payload = JSON.parse(line)
      } catch {
        return
      }
      if (payload.ready === true) {
        finish(null)
        return
      }
      if (payload.ready === false) {
        finish(Object.assign(new Error(String(payload.error ?? '语音合成不可用')), { code: 'tts-unavailable' }))
        return
      }
      const entry = ttsState.pending.get(payload.id)
      if (entry === undefined) return
      ttsState.pending.delete(payload.id)
      if (payload.ok === true && typeof payload.out === 'string') entry.resolve(payload.out)
      else entry.reject(Object.assign(new Error(String(payload.error ?? '语音合成失败')), { code: 'tts-failed' }))
    }
    child.stdout.setEncoding('utf8')
    child.stdout.on('data', (chunk) => {
      buffer += chunk
      let index = buffer.indexOf('\n')
      while (index >= 0) {
        const line = buffer.slice(0, index).trim()
        buffer = buffer.slice(index + 1)
        if (line.length > 0) handleLine(line)
        index = buffer.indexOf('\n')
      }
    })
    child.stderr.setEncoding('utf8')
    child.stderr.on('data', () => {})
    child.on('error', (error) => finish(Object.assign(new Error(`语音合成启动失败：${error.message}`), { code: 'tts-unavailable' })))
    child.on('exit', () => {
      finish(Object.assign(new Error('语音合成进程意外退出'), { code: 'tts-unavailable' }))
      cleanupTtsWorker(child)
    })
  })
}

async function ensureTtsWorker() {
  if (ttsState.ready !== null) return ttsState.ready
  const promise = startTtsWorker()
  ttsState.ready = promise
  promise.catch(() => {
    if (ttsState.ready === promise) ttsState.ready = null
  })
  return promise
}

const OMNIVOICE_STATE_KEY = Symbol.for('dsh-task-interview/omnivoice')
const omnivoiceState = (globalThis[OMNIVOICE_STATE_KEY] ??= {
  child: null,
  ready: null,
  pending: new Map(),
  nextId: 0,
  queue: Promise.resolve(),
  stderrTail: '',
  inFlightKind: null,
})
if (omnivoiceState.inFlightKind === undefined) omnivoiceState.inFlightKind = null

function cleanupOmnivoiceWorker(child) {
  if (omnivoiceState.child !== child) return
  omnivoiceState.child = null
  omnivoiceState.ready = null
  for (const [, entry] of omnivoiceState.pending) {
    clearTimeout(entry.timer)
    entry.reject(Object.assign(new Error('OmniVoice 合成进程已退出'), { code: 'tts-worker-exited' }))
  }
  omnivoiceState.pending.clear()
}

function startOmnivoiceWorker() {
  return new Promise((resolve, reject) => {
    const status = omnivoiceStatus()
    if (!status.available || status.python === null) {
      reject(Object.assign(new Error('缺少 OmniVoice 模型或 Python 运行环境'), { code: 'tts-model-missing' }))
      return
    }
    omnivoiceState.stderrTail = ''
    const child = spawn(status.python, [
      OMNIVOICE_WORKER_SCRIPT,
      '--model', OMNIVOICE_MODEL,
      '--prompts-dir', TTS_VOICE_PROMPT_DIR,
    ], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env, PYTHONUNBUFFERED: '1' },
    })
    omnivoiceState.child = child
    let buffer = ''
    let settled = false
    const finish = (error) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (error) {
        try {
          child.kill('SIGKILL')
        } catch {
          /* ignore */
        }
        reject(error)
      } else {
        resolve()
      }
    }
    const timer = setTimeout(() => finish(Object.assign(new Error('OmniVoice 模型加载超时'), { code: 'tts-timeout' })), 300000)
    const handleLine = (line) => {
      let payload
      try {
        payload = JSON.parse(line)
      } catch {
        return
      }
      if (payload.type === 'ready') {
        if (payload.ok === true) finish(null)
        else finish(Object.assign(new Error(String(payload.error ?? 'OmniVoice 加载失败')), { code: 'tts-unavailable' }))
        return
      }
      if (payload.type !== 'result') return
      const entry = omnivoiceState.pending.get(payload.id)
      if (entry === undefined) return
      omnivoiceState.pending.delete(payload.id)
      clearTimeout(entry.timer)
      if (omnivoiceState.inFlightKind === entry.kind) omnivoiceState.inFlightKind = null
      if (payload.ok === true) entry.resolve(payload)
      else entry.reject(Object.assign(new Error(String(payload.error ?? 'OmniVoice 合成失败')), { code: 'tts-failed' }))
    }
    child.stdout.setEncoding('utf8')
    child.stdout.on('data', (chunk) => {
      buffer += chunk
      let index = buffer.indexOf('\n')
      while (index >= 0) {
        const line = buffer.slice(0, index).trim()
        buffer = buffer.slice(index + 1)
        if (line.length > 0) handleLine(line)
        index = buffer.indexOf('\n')
      }
    })
    child.stderr.setEncoding('utf8')
    child.stderr.on('data', (chunk) => {
      omnivoiceState.stderrTail = `${omnivoiceState.stderrTail}${chunk}`.slice(-1500)
    })
    child.on('error', (error) => finish(Object.assign(new Error(`OmniVoice 启动失败：${error.message}`), { code: 'tts-unavailable' })))
    child.on('exit', (code, signal) => {
      const tail = omnivoiceState.stderrTail.trim().split('\n').slice(-2).join(' | ').slice(0, 300)
      finish(Object.assign(new Error(`OmniVoice 进程意外退出（${code ?? signal ?? 'unknown'}）${tail.length > 0 ? `：${tail}` : ''}`), { code: 'tts-unavailable' }))
      cleanupOmnivoiceWorker(child)
    })
  })
}

async function ensureOmnivoiceWorker() {
  if (omnivoiceState.ready !== null) return omnivoiceState.ready
  const promise = startOmnivoiceWorker()
  omnivoiceState.ready = promise
  promise.catch(() => {
    if (omnivoiceState.ready === promise) omnivoiceState.ready = null
  })
  return promise
}

async function runOmnivoiceRequest(payload, timeoutMs = 600000) {
  await ensureOmnivoiceWorker()
  return new Promise((resolve, reject) => {
    const id = `omni-${++omnivoiceState.nextId}`
    const timer = setTimeout(() => {
      if (!omnivoiceState.pending.has(id)) return
      omnivoiceState.pending.delete(id)
      if (omnivoiceState.inFlightKind === (payload.kind || 'other')) omnivoiceState.inFlightKind = null
      reject(Object.assign(new Error('语音合成超时，请稍后重试'), { code: 'tts-timeout' }))
    }, timeoutMs)
    const kind = payload.kind || 'other'
    omnivoiceState.pending.set(id, { resolve, reject, timer, kind })
    omnivoiceState.inFlightKind = payload.kind || 'other'
    try {
      omnivoiceState.child.stdin.write(`${JSON.stringify({ id, ...payload })}\n`)
    } catch {
      clearTimeout(timer)
      omnivoiceState.pending.delete(id)
      omnivoiceState.inFlightKind = null
      reject(Object.assign(new Error('OmniVoice 请求写入失败'), { code: 'tts-unavailable' }))
    }
  })
}

function queueOmnivoiceRequest(payload, timeoutMs) {
  const run = () => runOmnivoiceRequest(payload, timeoutMs)
  const job = omnivoiceState.queue.then(run, run)
  omnivoiceState.queue = job.catch(() => {})
  return job
}

async function prepareOmnivoiceVoice(voice) {
  if (voice.mode === 'auto' || voice.mode === 'design' || voiceIsReady(voice)) return
  await queueOmnivoiceRequest({
    action: 'prepare',
    voice: voiceDescriptor(voice),
    outPrompt: voicePromptPath(voice.id),
  }, 600000)
}

function scheduleOmnivoiceVoicePrepare(voiceId) {
  void (async () => {
    try {
      if (!hqTtsAvailable()) return
      const store = await loadVoiceStore()
      const voice = pickVoice(store, voiceId)
      await prepareOmnivoiceVoice(voice)
    } catch (error) {
      console.error(`[task-interview] OmniVoice 音色准备失败（${voiceId}）：`, error instanceof Error ? error.message : error)
    }
  })()
}

/* ---------- 音色试听（preview）与高质感回复任务（async job） ---------- */

function previewIsBusy(voiceId) {
  const job = ttsState.previewJobs.get(voiceId)
  return Boolean(job && (job.status === 'pending' || job.status === 'running'))
}

/** Kick off background generation of one voice's preview sample (latest-wins). */
function startVoicePreviewJob(voiceId) {
  const existing = ttsState.previewJobs.get(voiceId)
  if (existing && (existing.status === 'pending' || existing.status === 'running') && !existing.cancelled) return existing
  if (existsSync(voicePreviewPath(voiceId))) {
    const readyJob = { voiceId, status: 'ready', cancelled: false, error: '', updatedAt: Date.now() }
    ttsState.previewJobs.set(voiceId, readyJob)
    return readyJob
  }
  // 最新点击优先：取消还没开始执行的旧试听任务。
  for (const [id, job] of ttsState.previewJobs) {
    if (id !== voiceId && job.status === 'pending') {
      job.cancelled = true
      job.status = 'cancelled'
      job.updatedAt = Date.now()
    }
  }
  const job = { voiceId, status: 'pending', cancelled: false, error: '', updatedAt: Date.now() }
  ttsState.previewJobs.set(voiceId, job)
  void (async () => {
    try {
      const store = await loadVoiceStore()
      const voice = allVoices(store).find(item => item.id === voiceId)
      if (voice === undefined) throw Object.assign(new Error('所选音色不存在'), { code: 'tts-voice-not-found' })
      if (!hqTtsAvailable()) throw Object.assign(new Error('OmniVoice 语音后端不可用'), { code: 'tts-voice-unsupported' })
      if (voice.mode !== 'auto' && !voiceIsReady(voice)) {
        await queueOmnivoiceRequest({
          action: 'prepare',
          voice: voiceDescriptor(voice),
          outPrompt: voicePromptPath(voice.id),
          numStep: OMNIVOICE_DEFAULT_STEPS,
          kind: 'prepare',
        }, REPLY_JOB_TIMEOUT_MS)
      }
      if (job.cancelled) {
        job.status = 'cancelled'
        job.updatedAt = Date.now()
        return
      }
      job.status = 'running'
      job.updatedAt = Date.now()
      const outPath = voicePreviewPath(voice.id)
      await mkdir(TTS_VOICE_PREVIEW_DIR, { recursive: true })
      const language = String(process.env.TASK_INTERVIEW_OMNIVOICE_LANGUAGE ?? '').trim()
      await queueOmnivoiceRequest({
        action: 'synthesize',
        text: TTS_PREVIEW_TEXT,
        out: outPath,
        voice: voiceDescriptor(voice),
        ...(language.length > 0 ? { language } : {}),
        numStep: OMNIVOICE_DEFAULT_STEPS,
        speed: 1.0,
        kind: 'preview',
      }, REPLY_JOB_TIMEOUT_MS)
      if (!existsSync(outPath)) throw new Error('没有生成试听音频')
      job.status = 'ready'
      job.updatedAt = Date.now()
    } catch (error) {
      job.status = job.cancelled ? 'cancelled' : 'error'
      job.error = error instanceof Error ? error.message : String(error)
      job.updatedAt = Date.now()
    }
  })()
  return job
}

function cleanupReplyJobs() {
  const now = Date.now()
  for (const [id, job] of ttsState.jobs) {
    if (now - job.createdAt > REPLY_JOB_TTL_MS) ttsState.jobs.delete(id)
  }
  if (ttsState.jobs.size > REPLY_JOB_MAX) {
    const sorted = [...ttsState.jobs.entries()].sort((a, b) => a[1].createdAt - b[1].createdAt)
    for (const [id] of sorted.slice(0, ttsState.jobs.size - REPLY_JOB_MAX)) ttsState.jobs.delete(id)
  }
}

/**
 * 新的高质感回复任务开始前：取消仍在排队的旧回复任务；若 worker 正在合成就重启它，
 * 避免旧句占用 1–2 分钟 CPU 让新回复一直排队（模型加载只需数秒）。
 */
function cancelStaleReplyWork(keepJobId) {
  for (const [id, job] of ttsState.jobs) {
    if (id === keepJobId || job.status === 'done' || job.status === 'error' || job.status === 'cancelled') continue
    job.cancelled = true
    if (job.status === 'pending' || job.status === 'running') job.status = 'cancelled'
  }
  if (omnivoiceState.pending.size > 0 && omnivoiceState.inFlightKind !== 'preview') {
    try {
      const child = omnivoiceState.child
      if (child !== null && typeof child.kill === 'function') child.kill('SIGKILL')
    } catch {
      /* ignore */
    }
  }
}

async function runReplySynthesisJob(job, cleaned, requestedVoiceId) {
  try {
    if (job.cancelled) {
      job.status = 'cancelled'
      return
    }
    job.status = 'running'
    job.updatedAt = Date.now()
    const store = await loadVoiceStore()
    const voice = pickVoice(store, requestedVoiceId)
    const filePath = await synthesizeOmnivoiceSpeech(cleaned, voice)
    if (job.cancelled) {
      job.status = 'cancelled'
      job.updatedAt = Date.now()
      return
    }
    job.status = 'done'
    job.filePath = filePath
    job.provider = 'omnivoice'
    job.voiceId = voice.id
    job.updatedAt = Date.now()
  } catch (error) {
    if (job.cancelled) {
      job.status = 'cancelled'
      job.updatedAt = Date.now()
      return
    }
    // OmniVoice 失败时兜底用快速语音，至少让用户听到这条回复。
    try {
      if (fastTtsAvailable()) {
        const filePath = await synthesizePiperSpeech(cleaned)
        job.status = 'done'
        job.filePath = filePath
        job.provider = 'piper'
        job.voiceId = 'default'
        job.updatedAt = Date.now()
        return
      }
    } catch {
      /* ignore */
    }
    job.status = 'error'
    job.error = error instanceof Error ? error.message : String(error)
    job.updatedAt = Date.now()
  }
}

function startReplyJob(cleaned, requestedVoiceId) {
  cleanupReplyJobs()
  const id = `ttsjob-${++ttsState.jobSeq}`
  const job = {
    id,
    status: 'pending',
    cancelled: false,
    filePath: null,
    provider: '',
    voiceId: '',
    error: '',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
  ttsState.jobs.set(id, job)
  cancelStaleReplyWork(id)
  void runReplySynthesisJob(job, cleaned, requestedVoiceId)
  return job
}

function normalizeSpeechText(text) {
  return stripMarkupForSpeech(text).replace(/[「」『』“”"]/g, '').slice(0, TTS_MAX_CHARS)
}

/** Synthesize one short line with Piper to a cached wav file, serialized per process. */
function synthesizePiperSpeech(cleaned) {
  const hash = createHash('sha1').update(cleaned).digest('hex')
  const outPath = join(TTS_CACHE_DIR, `${hash}.wav`)
  const run = async () => {
    if (existsSync(outPath)) return outPath
    await mkdir(TTS_CACHE_DIR, { recursive: true })
    await ensureTtsWorker()
    return new Promise((resolve, reject) => {
      const id = `tts-${++ttsState.nextId}`
      ttsState.pending.set(id, { resolve, reject })
      try {
        ttsState.child.stdin.write(`${JSON.stringify({ id, text: cleaned, out: outPath })}\n`)
      } catch (error) {
        ttsState.pending.delete(id)
        reject(Object.assign(new Error('语音合成写入失败'), { code: 'tts-unavailable' }))
      }
    })
  }
  const job = ttsState.queue.then(run, run)
  ttsState.queue = job.catch(() => {})
  return job
}

/** Synthesize one short line with OmniVoice; the voice descriptor is part of the cache key. */
function synthesizeOmnivoiceSpeech(cleaned, voice) {
  const descriptor = voiceDescriptor(voice)
  const hash = createHash('sha1').update(JSON.stringify({
    voice: descriptor,
    text: cleaned,
    steps: OMNIVOICE_DEFAULT_STEPS,
  })).digest('hex')
  const outPath = join(OMNIVOICE_CACHE_DIR, `${hash}.wav`)
  const run = async () => {
    if (existsSync(outPath)) return outPath
    await mkdir(OMNIVOICE_CACHE_DIR, { recursive: true })
    const language = String(process.env.TASK_INTERVIEW_OMNIVOICE_LANGUAGE ?? '').trim()
    await queueOmnivoiceRequest({
      action: 'synthesize',
      text: cleaned,
      out: outPath,
      voice: descriptor,
      ...(language.length > 0 ? { language } : {}),
      numStep: OMNIVOICE_DEFAULT_STEPS,
      speed: 1.0,
      kind: 'reply',
    })
    if (!existsSync(outPath)) throw Object.assign(new Error('OmniVoice 没有生成音频文件'), { code: 'tts-failed' })
    return outPath
  }
  return run()
}

/**
 * Synthesize one short line with the active reply mode.
 *  - fast (Piper): returns a wav file path synchronously (≈1s);
 *  - hq (OmniVoice): starts an async job so the HTTP request returns immediately
 *    and the client polls for completion (CPU synthesis takes tens of seconds).
 */
async function synthesizeSpeech(text, requestedVoiceId) {
  const cleaned = normalizeSpeechText(text)
  if (cleaned.length === 0) throw Object.assign(new Error('没有可朗读的内容'), { code: 'tts-empty' })
  await loadVoiceStore()
  const primary = ttsProvider()
  if (primary === null) throw Object.assign(new Error('未找到可用的本地语音模型'), { code: 'tts-model-missing' })
  if (primary === 'piper') {
    const filePath = await synthesizePiperSpeech(cleaned)
    return { mode: 'sync', filePath, provider: 'piper', voiceId: 'default' }
  }
  const job = startReplyJob(cleaned, requestedVoiceId)
  return { mode: 'async', job }
}

async function handleTts(ctx, req, res) {
  const body = await readJsonBody(req)
  const text = typeof body.text === 'string' ? body.text : ''
  if (text.trim().length === 0) {
    writeJson(res, 400, { ok: false, code: 'tts-empty', message: '没有可朗读的内容' })
    return
  }
  try {
    const requestedVoiceId = typeof body.voiceId === 'string' ? body.voiceId.trim().slice(0, 80) : ''
    const result = await synthesizeSpeech(text, requestedVoiceId)
    if (result.mode === 'async') {
      writeJson(res, 202, {
        ok: true,
        pending: true,
        jobId: result.job.id,
        provider: 'omnivoice',
        mode: 'hq',
        message: '高质感语音正在后台合成',
      })
      return
    }
    const audio = await readFile(result.filePath)
    res.writeHead(200, {
      'Content-Type': 'audio/wav',
      'Content-Length': String(audio.length),
      'Cache-Control': 'no-store',
      'X-TTS-Provider': result.provider,
      'X-TTS-Voice': result.voiceId,
    })
    res.end(audio)
  } catch (error) {
    const code = (error && error.code) ?? 'tts-failed'
    const message = error instanceof Error ? error.message : String(error)
    writeJson(res, 503, { ok: false, code, message: `本地语音合成不可用：${message}` })
  }
}

async function handleTtsJobStatus(ctx, req, res) {
  const body = await readJsonBody(req)
  const jobId = cleanString(body.jobId, 80)
  cleanupReplyJobs()
  const job = ttsState.jobs.get(jobId)
  if (job === undefined) {
    writeJson(res, 404, { ok: false, code: 'tts-job-not-found', message: '语音合成任务不存在或已过期' })
    return
  }
  writeJson(res, 200, {
    ok: true,
    jobId: job.id,
    status: job.status,
    provider: job.provider || '',
    voiceId: job.voiceId || '',
    error: job.error || '',
  })
}

async function handleTtsJobAudio(ctx, req, res) {
  const body = await readJsonBody(req)
  const jobId = cleanString(body.jobId, 80)
  const job = ttsState.jobs.get(jobId)
  if (job === undefined) {
    writeJson(res, 404, { ok: false, code: 'tts-job-not-found', message: '语音合成任务不存在或已过期' })
    return
  }
  if (job.status !== 'done' || typeof job.filePath !== 'string' || !existsSync(job.filePath)) {
    writeJson(res, 409, { ok: false, code: 'tts-job-not-ready', message: '语音尚未合成完成' })
    return
  }
  const audio = await readFile(job.filePath)
  res.writeHead(200, {
    'Content-Type': 'audio/wav',
    'Content-Length': String(audio.length),
    'Cache-Control': 'no-store',
    'X-TTS-Provider': job.provider || 'omnivoice',
    'X-TTS-Voice': job.voiceId || '',
  })
  res.end(audio)
}

async function handleTtsMode(ctx, req, res) {
  const body = await readJsonBody(req)
  const mode = body.mode === REPLY_MODE_HQ ? REPLY_MODE_HQ : body.mode === REPLY_MODE_FAST ? REPLY_MODE_FAST : ''
  if (mode === '') {
    writeJson(res, 400, { ok: false, code: 'tts-mode-invalid', message: '语音模式只能是 fast 或 hq' })
    return
  }
  if (mode === REPLY_MODE_HQ && !hqTtsAvailable()) {
    writeJson(res, 400, { ok: false, code: 'tts-mode-unavailable', message: 'OmniVoice 语音后端不可用，无法启用高质感回复' })
    return
  }
  if (mode === REPLY_MODE_FAST && !fastTtsAvailable()) {
    writeJson(res, 400, { ok: false, code: 'tts-mode-unavailable', message: '本机快速语音不可用' })
    return
  }
  const store = await loadVoiceStore()
  store.replyMode = mode
  await saveVoiceStore(store)
  writeJson(res, 200, { ok: true, ...(await voiceListPayload()) })
}

async function handleTtsVoicePreview(ctx, req, res) {
  const body = await readJsonBody(req)
  const voiceId = validVoiceId(cleanString(body.voiceId, 80))
  if (voiceId.length === 0) {
    writeJson(res, 400, { ok: false, code: 'tts-voice-id-invalid', message: '音色 ID 无效' })
    return
  }
  if (!hqTtsAvailable()) {
    writeJson(res, 400, { ok: false, code: 'tts-voice-unsupported', message: 'OmniVoice 语音后端不可用，无法生成试听' })
    return
  }
  const store = await loadVoiceStore()
  const voice = allVoices(store).find(item => item.id === voiceId)
  if (voice === undefined) {
    writeJson(res, 404, { ok: false, code: 'tts-voice-not-found', message: '所选音色不存在' })
    return
  }
  if (existsSync(voicePreviewPath(voice.id))) {
    const doneJob = { voiceId: voice.id, status: 'ready', cancelled: false, error: '', updatedAt: Date.now() }
    ttsState.previewJobs.set(voice.id, doneJob)
    writeJson(res, 200, { ok: true, voiceId: voice.id, status: 'ready' })
    return
  }
  const job = startVoicePreviewJob(voice.id)
  writeJson(res, 200, {
    ok: true,
    voiceId: voice.id,
    status: job.status === 'ready' ? 'ready' : job.status === 'error' ? 'error' : job.status === 'cancelled' ? 'pending' : job.status,
    error: job.error || '',
  })
}

async function handleTtsVoicePreviewStatus(ctx, req, res) {
  const body = await readJsonBody(req)
  const voiceId = validVoiceId(cleanString(body.voiceId, 80))
  const previewReady = voiceId.length > 0 && existsSync(voicePreviewPath(voiceId))
  const job = ttsState.previewJobs.get(voiceId)
  writeJson(res, 200, {
    ok: true,
    voiceId,
    previewReady,
    status: previewReady ? 'ready' : (job?.status ?? 'idle'),
    error: job?.error ?? '',
  })
}

async function handleTtsVoicePreviewAudio(ctx, req, res) {
  const body = await readJsonBody(req)
  const voiceId = validVoiceId(cleanString(body.voiceId, 80))
  if (voiceId.length === 0) {
    writeJson(res, 400, { ok: false, code: 'tts-voice-id-invalid', message: '音色 ID 无效' })
    return
  }
  const filePath = voicePreviewPath(voiceId)
  if (!existsSync(filePath)) {
    writeJson(res, 404, { ok: false, code: 'tts-preview-missing', message: '试听音频尚未生成' })
    return
  }
  const audio = await readFile(filePath)
  res.writeHead(200, {
    'Content-Type': 'audio/wav',
    'Content-Length': String(audio.length),
    'Cache-Control': 'no-store',
    'X-TTS-Voice': voiceId,
  })
  res.end(audio)
}

/* ------------------------------------------------------------------ */
/* Voice presets (OmniVoice voice design / voice clone)                */
/* ------------------------------------------------------------------ */

async function handleTtsVoices(ctx, req, res) {
  writeJson(res, 200, { ok: true, ...(await voiceListPayload()) })
}

async function handleTtsVoiceSelect(ctx, req, res) {
  const body = await readJsonBody(req)
  const voiceId = validVoiceId(cleanString(body.voiceId, 80))
  if (voiceId.length === 0) {
    writeJson(res, 400, { ok: false, code: 'tts-voice-id-invalid', message: '音色 ID 无效' })
    return
  }
  if (!hqTtsAvailable()) {
    writeJson(res, 400, { ok: false, code: 'tts-voice-unsupported', message: '当前语音后端不支持切换音色' })
    return
  }
  const store = await loadVoiceStore()
  const voice = allVoices(store).find(item => item.id === voiceId)
  if (voice === undefined) {
    writeJson(res, 404, { ok: false, code: 'tts-voice-not-found', message: '所选音色不存在' })
    return
  }
  store.selectedVoiceId = voice.id
  // “使用”某个音色即切换到高质感回复模式，否则选了音色对话里也不会用它。
  store.replyMode = REPLY_MODE_HQ
  await saveVoiceStore(store)
  if (!voiceIsReady(voice)) scheduleOmnivoiceVoicePrepare(voice.id)
  // 顺便预热这个音色的试听样本，下次点开即可立即播放。
  if (!existsSync(voicePreviewPath(voice.id))) startVoicePreviewJob(voice.id)
  writeJson(res, 200, { ok: true, selectedVoiceId: voice.id, ...(await voiceListPayload()) })
}

async function handleTtsVoiceSave(ctx, req, res) {
  if (!hqTtsAvailable()) {
    writeJson(res, 400, { ok: false, code: 'tts-voice-unsupported', message: 'OmniVoice 语音后端不可用，无法保存自定义音色' })
    return
  }
  const body = await readJsonBody(req)
  const label = cleanString(body.label, 24)
  if (label.length === 0) {
    writeJson(res, 400, { ok: false, code: 'tts-voice-invalid', message: '请填写音色名称' })
    return
  }
  const mode = body.mode === 'design' ? 'design' : body.mode === 'clone' ? 'clone' : ''
  if (mode === '') {
    writeJson(res, 400, { ok: false, code: 'tts-voice-invalid', message: '音色类型只能是“声线设计”或“声线克隆”' })
    return
  }
  const store = await loadVoiceStore()
  if (store.voices.length >= MAX_CUSTOM_VOICES) {
    writeJson(res, 409, { ok: false, code: 'tts-voice-limit', message: `最多保存 ${MAX_CUSTOM_VOICES} 个自定义音色` })
    return
  }
  const id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
  const voice = {
    id,
    label,
    mode,
    builtin: false,
    description: mode === 'design' ? '自定义声线设计' : '自定义声线克隆',
    createdAt: Date.now(),
  }
  let refAudio = null
  try {
    if (mode === 'design') {
      voice.instruct = normalizeInstruct(body.instruct)
    } else {
      const encoded = typeof body.refAudioBase64 === 'string' ? body.refAudioBase64.trim() : ''
      if (encoded.length === 0) throw Object.assign(new Error('请上传参考音频（WAV，16bit PCM，2–30 秒）'), { code: 'tts-voice-invalid' })
      if (encoded.length > Math.ceil(MAX_VOICE_REF_BYTES * 1.4)) throw Object.assign(new Error('参考音频过大（最多 16MB）'), { code: 'tts-voice-invalid' })
      refAudio = Buffer.from(encoded, 'base64')
      if (refAudio.byteLength === 0 || refAudio.byteLength > MAX_VOICE_REF_BYTES) {
        throw Object.assign(new Error('参考音频为空或过大（最多 16MB）'), { code: 'tts-voice-invalid' })
      }
      let info
      try {
        info = validateReferenceAudio(refAudio)
      } catch (error) {
        throw Object.assign(new Error(error instanceof Error ? error.message : '参考音频格式无效'), { code: 'tts-voice-invalid' })
      }
      let refText = cleanString(body.refText, 400)
      if (refText.length < 2) {
        try {
          refText = await transcribeWav(refAudio, 'zh')
        } catch (error) {
          throw Object.assign(new Error(`无法自动转写参考音频（${error instanceof Error ? error.message : 'ASR 不可用'}），请手动填写参考文本`), { code: 'tts-voice-invalid' })
        }
      }
      if (refText.trim().length < 2) {
        throw Object.assign(new Error('没能识别出参考音频的内容，请手动填写参考文本'), { code: 'tts-voice-invalid' })
      }
      voice.refText = refText
      voice.description = `声线克隆 · ${info.seconds.toFixed(1)} 秒参考音频`
    }
    if (mode === 'clone' && refAudio !== null) {
      await mkdir(TTS_VOICE_REF_DIR, { recursive: true })
      await writeFile(voiceRefPath(id), refAudio)
    }
    // 立刻生成一次固定音色数据，失败则不保留这个音色，避免留下无法语音的音色。
    await prepareOmnivoiceVoice(voice)
    store.voices.push(voice)
    store.selectedVoiceId = id
    store.replyMode = REPLY_MODE_HQ
    await saveVoiceStore(store)
    // 新音色保存后自动生成试听样本（后台），并立刻返回让界面能先展示/选中。
    startVoicePreviewJob(id)
    writeJson(res, 200, { ok: true, savedVoiceId: id, ...(await voiceListPayload()) })
  } catch (error) {
    await rm(voiceRefPath(id), { force: true }).catch(() => {})
    await rm(voicePromptPath(id), { force: true }).catch(() => {})
    const code = (error && error.code) ?? 'tts-voice-failed'
    const message = error instanceof Error ? error.message : String(error)
    writeJson(res, 422, { ok: false, code, message: `音色保存失败：${message}` })
  }
}

async function handleTtsVoiceDelete(ctx, req, res) {
  const body = await readJsonBody(req)
  const voiceId = validVoiceId(cleanString(body.voiceId, 80))
  if (voiceId.length === 0) {
    writeJson(res, 400, { ok: false, code: 'tts-voice-id-invalid', message: '音色 ID 无效' })
    return
  }
  const store = await loadVoiceStore()
  const voice = store.voices.find(item => item.id === voiceId)
  if (voice === undefined) {
    writeJson(res, voiceId.length === 0 ? 400 : 404, { ok: false, code: 'tts-voice-not-found', message: '只能删除自己保存的音色' })
    return
  }
  store.voices = store.voices.filter(item => item.id !== voiceId)
  if (store.selectedVoiceId === voiceId) store.selectedVoiceId = DEFAULT_VOICE_ID
  await saveVoiceStore(store)
  await rm(voicePromptPath(voiceId), { force: true }).catch(() => {})
  await rm(voiceRefPath(voiceId), { force: true }).catch(() => {})
  await rm(voicePreviewPath(voiceId), { force: true }).catch(() => {})
  ttsState.previewJobs.delete(voiceId)
  writeJson(res, 200, { ok: true, ...(await voiceListPayload()) })
}

/* ------------------------------------------------------------------ */
/* Local speech recognition (sherpa-onnx + SenseVoice)                 */
/* ------------------------------------------------------------------ */

// 语音识别放在插件自己的 host 端：直接复用 dsh 自带的 sherpa-onnx-node 原生包和
// SenseVoice 模型，避免依赖 dsh speech 插件的“准备/下载”状态机（此前会卡在
// “正在准备语音”）。客户端录好 16kHz 单声道 PCM16 WAV 后 POST 到这里。

const ASR_MAX_BYTES = 24 * 1024 * 1024
const ASR_MODEL_DIR = join(homedir(), '.dsh', 'speech-to-text', 'sensevoice', 'models')
const ASR_MODEL = process.env.TASK_INTERVIEW_ASR_MODEL ?? join(ASR_MODEL_DIR, 'sensevoice-onnx', 'model.int8.onnx')
const ASR_TOKENS = process.env.TASK_INTERVIEW_ASR_TOKENS ?? join(ASR_MODEL_DIR, 'sensevoice-onnx', 'tokens.txt')
const ASR_VAD = process.env.TASK_INTERVIEW_ASR_VAD ?? join(ASR_MODEL_DIR, 'silero', 'silero_vad.onnx')
const ASR_LANGUAGES = ['auto', 'zh', 'en', 'yue', 'ja', 'ko']
const ASR_WORKER_SCRIPT = join(PLUGIN_ROOT, 'scripts', 'asr_worker.mjs')
const ASR_THREADS = (() => {
  const value = Number(process.env.TASK_INTERVIEW_ASR_THREADS)
  return Number.isFinite(value) && value > 0 ? Math.min(8, Math.round(value)) : 4
})()
// 一段时间没人用就停掉识别进程，释放内存（首次使用重新加载约 2 秒）；下一条语音会透明地重新拉起。
const ASR_IDLE_KILL_MS = 10 * 60 * 1000
const ASR_LOAD_TIMEOUT_MS = 120 * 1000
const ASR_REQUEST_TIMEOUT_MS = 5 * 60 * 1000
const ASR_STATE_KEY = Symbol.for('dsh-task-interview/asr')

/** Locate the dsh installation so `sherpa-onnx-node` resolves like other shipped packages. */
function resolveDshModuleRoot() {
  const candidates = []
  if (typeof process.env.DSH_MODULES_ROOT === 'string' && process.env.DSH_MODULES_ROOT.length > 0) candidates.push(process.env.DSH_MODULES_ROOT)
  const argvPath = process.argv[1]
  if (typeof argvPath === 'string' && argvPath.length > 0) {
    let dir
    try {
      dir = dirname(realpathSync(argvPath))
    } catch {
      dir = dirname(argvPath)
    }
    for (let depth = 0; depth < 6 && dir && dir !== '/'; depth += 1) {
      candidates.push(dir)
      const parent = dirname(dir)
      if (parent === dir) break
      dir = parent
    }
  }
  try {
    candidates.push(join(dirname(process.execPath), '..', 'lib', 'node_modules', '@deepseek-ai', 'dsh'))
  } catch {
    /* ignore */
  }
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && existsSync(join(candidate, 'node_modules', 'sherpa-onnx-node', 'package.json'))) return candidate
  }
  return null
}

const asrState = (globalThis[ASR_STATE_KEY] ??= {
  child: null,
  ready: null,
  loaded: false,
  pending: new Map(),
  nextId: 0,
  loadMs: 0,
  error: null,
  stderrTail: '',
  idleTimer: null,
})
// 早期版本在主进程内直接加载识别器（热重载后 globalThis 里可能还留着旧的 ready/recognizer），
// 识别器状态版本升级时把旧的进程/等待队列清干净，让工作进程从零开始。
if (asrState.version !== 2) {
  if (asrState.child && typeof asrState.child.kill === 'function') {
    try {
      asrState.child.kill('SIGKILL')
    } catch {
      /* ignore */
    }
  }
  asrState.pending = new Map()
  asrState.child = null
  asrState.ready = null
  asrState.loaded = false
  asrState.idleTimer = null
  asrState.loadMs = 0
  asrState.error = null
  asrState.stderrTail = ''
  asrState.recognizer = undefined
  asrState.config = undefined
  asrState.version = 2
}

function asrStatus() {
  return {
    ready: asrState.loaded === true,
    loading: asrState.child !== null && asrState.loaded !== true,
    loadMs: asrState.loadMs,
    error: asrState.error,
  }
}

function clearAsrIdleTimer() {
  if (asrState.idleTimer !== null) {
    clearTimeout(asrState.idleTimer)
    asrState.idleTimer = null
  }
}

function scheduleAsrIdleKill() {
  clearAsrIdleTimer()
  asrState.idleTimer = setTimeout(() => {
    asrState.idleTimer = null
    const child = asrState.child
    if (child === null || asrState.pending.size > 0) return
    try {
      child.kill('SIGKILL')
    } catch {
      /* ignore */
    }
    cleanupAsrWorker(child)
  }, ASR_IDLE_KILL_MS)
  if (typeof asrState.idleTimer.unref === 'function') asrState.idleTimer.unref()
}

function cleanupAsrWorker(child) {
  if (asrState.child !== child) return
  asrState.child = null
  asrState.ready = null
  asrState.loaded = false
  clearAsrIdleTimer()
  for (const [, entry] of asrState.pending) {
    clearTimeout(entry.timer)
    entry.reject(Object.assign(new Error('语音识别进程已退出'), { code: 'asr-worker-exited' }))
  }
  asrState.pending.clear()
}

function startAsrWorker() {
  return new Promise((resolve, reject) => {
    const root = resolveDshModuleRoot()
    if (root === null) {
      reject(Object.assign(new Error('未找到随 DSH 附带的 sherpa-onnx-node'), { code: 'asr-runtime-missing' }))
      return
    }
    if (!existsSync(ASR_WORKER_SCRIPT)) {
      reject(Object.assign(new Error('缺少语音识别工作进程脚本'), { code: 'asr-runtime-missing' }))
      return
    }
    asrState.stderrTail = ''
    const child = spawn(process.execPath, [ASR_WORKER_SCRIPT], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: {
        ...process.env,
        TASK_INTERVIEW_DSH_ROOT: root,
        TASK_INTERVIEW_ASR_MODEL: ASR_MODEL,
        TASK_INTERVIEW_ASR_TOKENS: ASR_TOKENS,
        TASK_INTERVIEW_ASR_VAD: ASR_VAD,
        TASK_INTERVIEW_ASR_THREADS: String(ASR_THREADS),
      },
    })
    asrState.child = child
    let buffer = ''
    let settled = false
    const finish = (error) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (error) {
        try {
          child.kill('SIGKILL')
        } catch {
          /* ignore */
        }
        reject(error)
      } else {
        resolve()
      }
    }
    const timer = setTimeout(() => finish(Object.assign(new Error('语音识别启动超时'), { code: 'asr-timeout' })), ASR_LOAD_TIMEOUT_MS)
    const handleLine = (line) => {
      let payload
      try {
        payload = JSON.parse(line)
      } catch {
        return
      }
      if (payload.type === 'ready') {
        if (payload.ok === true) {
          asrState.loaded = true
          asrState.loadMs = Number(payload.loadMs) || 0
          asrState.error = null
          scheduleAsrIdleKill()
          finish(null)
        } else {
          asrState.error = String(payload.error ?? '语音识别加载失败')
          finish(Object.assign(new Error(asrState.error), { code: payload.code || 'asr-unavailable' }))
        }
        return
      }
      if (payload.type !== 'result') return
      const entry = asrState.pending.get(payload.id)
      if (entry === undefined) return
      asrState.pending.delete(payload.id)
      clearTimeout(entry.timer)
      if (payload.ok === true) {
        entry.resolve({
          text: typeof payload.text === 'string' ? payload.text : '',
          ms: Number(payload.ms) || 0,
          audioSeconds: Number(payload.audioSeconds) || 0,
          segments: Number(payload.segments) || 0,
        })
      } else {
        entry.reject(Object.assign(new Error(String(payload.error ?? '语音识别失败')), { code: payload.code || 'asr-failed' }))
      }
    }
    child.stdout.setEncoding('utf8')
    child.stdout.on('data', (chunk) => {
      buffer += chunk
      let index = buffer.indexOf('\n')
      while (index >= 0) {
        const line = buffer.slice(0, index).trim()
        buffer = buffer.slice(index + 1)
        if (line.length > 0) handleLine(line)
        index = buffer.indexOf('\n')
      }
    })
    child.stderr.setEncoding('utf8')
    child.stderr.on('data', (chunk) => {
      asrState.stderrTail = `${asrState.stderrTail}${chunk}`.slice(-4000)
    })
    child.on('error', (error) => finish(Object.assign(new Error(`语音识别进程启动失败：${error.message}`), { code: 'asr-unavailable' })))
    child.on('exit', (code, signal) => {
      finish(Object.assign(new Error(`语音识别进程意外退出（${signal ?? code ?? 'unknown'}）`), { code: 'asr-worker-exited' }))
      cleanupAsrWorker(child)
    })
  })
}

function ensureAsr() {
  if (asrState.loaded === true && asrState.child !== null) return Promise.resolve()
  if (asrState.ready !== null) return asrState.ready
  for (const [path, label] of [[ASR_MODEL, 'SenseVoice 模型'], [ASR_TOKENS, '词表'], [ASR_VAD, 'VAD 模型']]) {
    if (!existsSync(path)) {
      const error = Object.assign(new Error(`缺少本地语音识别模型：${label}`), { code: 'asr-model-missing' })
      asrState.error = error.message
      return Promise.reject(error)
    }
  }
  clearAsrIdleTimer()
  const promise = startAsrWorker()
  asrState.ready = promise
  promise.catch((error) => {
    asrState.error = error instanceof Error ? error.message : String(error)
    if (asrState.ready === promise) asrState.ready = null
  })
  return promise
}

/**
 * Transcribe a PCM16 WAV through the dedicated ASR worker process.
 * The worker segments long recordings with Silero VAD and runs SenseVoice off
 * the host event loop, so a 5–10 minute message no longer freezes the plugin.
 */
async function transcribeWav(audio, language) {
  await ensureAsr()
  clearAsrIdleTimer()
  const child = asrState.child
  if (child === null) throw Object.assign(new Error('语音识别进程不可用'), { code: 'asr-unavailable' })
  const id = `asr-${(asrState.nextId += 1)}`
  const payload = JSON.stringify({
    id,
    action: 'transcribe',
    wavBase64: audio.toString('base64'),
    language: ASR_LANGUAGES.includes(language) ? language : 'auto',
  })
  const result = await new Promise((resolve, reject) => {
    const entry = { resolve, reject, timer: null }
    entry.timer = setTimeout(() => {
      if (asrState.pending.delete(id)) reject(Object.assign(new Error('语音识别超时，请缩短录音或分几次说'), { code: 'asr-timeout' }))
    }, ASR_REQUEST_TIMEOUT_MS)
    asrState.pending.set(id, entry)
    try {
      child.stdin.write(`${payload}\n`, (error) => {
        if (!error) return
        if (asrState.pending.delete(id)) {
          clearTimeout(entry.timer)
          reject(Object.assign(new Error('语音识别进程写入失败'), { code: 'asr-worker-exited' }))
        }
      })
    } catch {
      asrState.pending.delete(id)
      clearTimeout(entry.timer)
      reject(Object.assign(new Error('语音识别进程不可用'), { code: 'asr-worker-exited' }))
    }
  })
  scheduleAsrIdleKill()
  return result
}

async function handleTranscribe(ctx, req, res) {
  const body = await readJsonBody(req)
  const encoded = typeof body.audioBase64 === 'string' ? body.audioBase64 : ''
  if (encoded.length === 0) {
    writeJson(res, 400, { ok: false, code: 'asr-empty', message: '没有收到录音数据' })
    return
  }
  if (encoded.length > ASR_MAX_BYTES * 2) {
    writeJson(res, 413, { ok: false, code: 'asr-too-large', message: '录音数据过大（单次最长约 10 分钟），请缩短录音或分几次说' })
    return
  }
  const audio = Buffer.from(encoded, 'base64')
  if (audio.byteLength === 0 || audio.byteLength > ASR_MAX_BYTES) {
    writeJson(res, 413, { ok: false, code: 'asr-too-large', message: '录音数据过大（单次最长约 10 分钟），请缩短录音或分几次说' })
    return
  }
  try {
    const started = Date.now()
    const result = await transcribeWav(audio, typeof body.language === 'string' ? body.language : 'auto')
    writeJson(res, 200, {
      ok: true,
      text: result.text,
      ms: Date.now() - started,
      workerMs: result.ms,
      audioSeconds: result.audioSeconds,
      segments: result.segments,
    })
  } catch (error) {
    const code = (error && error.code) ?? 'asr-failed'
    const message = error instanceof Error ? error.message : String(error)
    const status = code === 'asr-invalid-audio' || code === 'asr-empty-audio' || code === 'asr-empty' ? 422 : 503
    const prefix = ['asr-model-missing', 'asr-runtime-missing', 'asr-failed', 'asr-unavailable', 'asr-worker-exited', 'asr-timeout'].includes(code)
    writeJson(res, status, { ok: false, code, message: prefix ? `本地语音识别不可用：${message}` : message, retryable: true })
  }
}

async function handleAsrPrewarm(ctx, req, res) {
  await ensureAsr().catch(() => {})
  writeJson(res, 200, { ok: true, ...asrStatus() })
}

/**
 * Create a project directory on the Host. The composed directory picker in this
 * deployment serves the native picker (no browse capability), so the plugin host
 * creates the directory itself and the client then registers it as a Workspace.
 */
async function handleProjectCreate(ctx, req, res) {
  const body = await readJsonBody(req)
  const rawParent = typeof body.parentPath === 'string' ? body.parentPath.trim() : ''
  const rawName = typeof body.name === 'string' ? body.name.trim() : ''
  if (rawParent.length === 0) {
    writeJson(res, 400, { ok: false, code: 'missing-parent', message: '请填写项目所在目录' })
    return
  }
  if (rawName.length === 0) {
    writeJson(res, 400, { ok: false, code: 'missing-name', message: '请填写项目名' })
    return
  }
  if (/[\\/\u0000-\u001f]/.test(rawName) || rawName === '.' || rawName === '..' || rawName.length > 120) {
    writeJson(res, 400, { ok: false, code: 'bad-name', message: '项目名不能包含路径分隔符' })
    return
  }
  const parentPath = resolve(rawParent)
  const allowedRoots = [resolve(homedir()), ...String(process.env.TASK_INTERVIEW_PROJECT_ROOTS ?? '').split(process.platform === 'win32' ? ';' : ':').map(item => item.trim()).filter(Boolean).map(item => resolve(item))]
  const allowed = allowedRoots.some(root => {
    const rel = relative(root, parentPath)
    return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
  })
  if (!allowed) {
    writeJson(res, 403, { ok: false, code: 'parent-not-allowed', message: '只能在用户主目录或已配置的项目目录下创建项目' })
    return
  }
  const targetPath = join(parentPath, rawName)
  try {
    await mkdir(targetPath, { recursive: true })
    writeJson(res, 200, { ok: true, path: targetPath, home: homedir() })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    writeJson(res, 500, { ok: false, code: 'mkdir-failed', message: `创建项目目录失败：${message}` })
  }
}

/** Host home directory, used as the default parent for a new project. */
async function handleHome(ctx, req, res) {
  writeJson(res, 200, { ok: true, home: homedir() })
}

/* ------------------------------------------------------------------ */
/* Router                                                              */
/* ------------------------------------------------------------------ */

async function handleDocument(ctx, req, res) {
  const body = await readJsonBody(req)
  const interview = interviews.get(String(body.interviewId ?? ''))
  if (interview === undefined) {
    writeJson(res, 404, { ok: false, code: 'interview-not-found', message: '这次访谈已经失效，无法生成文档', retryable: false })
    return
  }
  if (interview.busy) {
    writeJson(res, 409, { ok: false, code: 'busy', message: '访谈还在处理中，请稍后生成', retryable: true })
    return
  }
  if (interview.document && body.refresh !== true) {
    // 已有缓存时也用 SSE 回放，客户端（postStream）只认事件流。
    const cached = interview.document
    const sendCached = openSse(res)
    try {
      sendCached({ type: 'phase', phase: 'documenting' })
      sendCached({ type: 'delta', text: cached })
      sendCached({ type: 'done', markdown: cached, cached: true })
    } finally {
      endSse(res)
    }
    return
  }

  interview.busy = true
  const send = openSse(res)
  const controller = new AbortController()
  const onClose = () => controller.abort()
  res.on('close', onClose)
  try {
    send({ type: 'phase', phase: 'documenting' })
    const full = await streamModel(ctx, {
      system: buildDocumentPrompt(interview),
      user: buildDocumentInput(interview),
      signal: controller.signal,
      maxTokens: 16000,
      noReasoning: true,
      onDelta: chunk => send({ type: 'delta', text: chunk }),
    })
    const markdown = String(full || '').trim()
    if (markdown.length < 80) throw Object.assign(new Error('生成的文档内容为空，请重试'), { code: 'empty-document' })
    interview.document = markdown
    interview.documentAt = Date.now()
    interview.updatedAt = Date.now()
    persistSoon()
    send({ type: 'done', markdown })
  } catch (error) {
    const aborted = controller.signal.aborted
    send({
      type: 'error',
      code: aborted ? 'aborted' : (error && error.code) ?? 'document-failed',
      message: aborted ? '已取消' : (error instanceof Error ? error.message : '生成需求文档失败，请重试'),
      retryable: !aborted,
    })
  } finally {
    interview.busy = false
    res.off('close', onClose)
    endSse(res)
  }
}

const ROUTES = {
  '/start': handleStart,
  '/chat': handleChat,
  '/conclude': handleConclude,
  '/end': handleEnd,
  '/state': handleState,
  '/delivered': handleDelivered,
  '/health': handleHealth,
  '/document': handleDocument,
  '/tts': handleTts,
  '/tts/mode': handleTtsMode,
  '/tts/job/status': handleTtsJobStatus,
  '/tts/job/audio': handleTtsJobAudio,
  '/tts/voices': handleTtsVoices,
  '/tts/voice/save': handleTtsVoiceSave,
  '/tts/voice/delete': handleTtsVoiceDelete,
  '/tts/voice/select': handleTtsVoiceSelect,
  '/tts/voice/preview': handleTtsVoicePreview,
  '/tts/voice/preview/status': handleTtsVoicePreviewStatus,
  '/tts/voice/preview/audio': handleTtsVoicePreviewAudio,
  '/transcribe': handleTranscribe,
  '/asr/prewarm': handleAsrPrewarm,
  '/project/create': handleProjectCreate,
  '/home': handleHome,
}

// A plugin restart (or a DSH upgrade) resumes the interviews the user had open.
restoreInterviews()

/** Stop background speech workers and flush the interview store. */
export async function dispose() {
  try {
    if (persistTimer !== null || interviews.size > 0) persistNow()
  } catch {
    /* best-effort */
  }
  for (const state of [omnivoiceState, asrState]) {
    if (state.child && typeof state.child.kill === 'function') {
      try {
        state.child.kill('SIGKILL')
      } catch {
        /* ignore */
      }
    }
  }
}

/** Route one request under the plugin's prefix. */
export async function handle(ctx, req, res, basePath) {
  const url = new URL(req.url ?? '/', 'http://localhost')
  const path = url.pathname
  const relative = path.slice(basePath.length) || '/'
  const handler = ROUTES[relative]
  if (handler === undefined) {
    if (relative === '/' || relative === '') {
      writeJson(res, 200, { ok: true, plugin: 'dsh-task-interview', routes: Object.keys(ROUTES) })
      return
    }
    writeJson(res, 404, { ok: false, code: 'not-found', message: `未知接口 ${relative}` })
    return
  }
  if (req.method !== 'POST') {
    writeJson(res, 405, { ok: false, code: 'method-not-allowed', message: '请使用 POST' })
    return
  }
  await handler(ctx, req, res)
}
