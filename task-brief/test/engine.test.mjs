import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'

const dataDir = mkdtempSync(join(tmpdir(), 'task-interview-test-'))
process.env.TASK_INTERVIEW_DATA_DIR = dataDir

const engine = await import('../engine.js')
const BASE = '/task-interview/api'

test.after(async () => { await engine.dispose() })

let savedInterviewId = null

function request(path, body, method = 'POST') {
  const req = Readable.from([Buffer.from(JSON.stringify(body ?? {}))])
  req.method = method
  req.url = `${BASE}${path}`
  return req
}

function response() {
  const chunks = []
  let status = 0
  let resolveEnd
  const ended = new Promise(resolve => { resolveEnd = resolve })
  const res = Readable.from([])
  res.headersSent = false
  res.writableEnded = false
  res.writeHead = (code) => {
    status = code
    res.headersSent = true
    return res
  }
  res.write = (chunk) => {
    chunks.push(String(chunk))
    return true
  }
  res.end = (chunk) => {
    if (chunk !== undefined) chunks.push(String(chunk))
    res.writableEnded = true
    resolveEnd()
    return res
  }
  res.on('close', () => {})
  return { res, status: () => status, body: async () => { await ended; return JSON.parse(chunks.join('')) } }
}

async function call(path, body, method = 'POST') {
  const out = response()
  await engine.handle({ get: () => undefined }, request(path, body, method), out.res, BASE)
  return { status: out.status(), data: await out.body() }
}

test('rejects invalid duration', async () => {
  const result = await call('/start', { durationSec: 5 })
  assert.equal(result.status, 400)
  assert.equal(result.data.code, 'bad-duration')
})

test('starts, reports state, ends, and restores snapshot after dispose', async () => {
  const started = await call('/start', { durationSec: 600 })
  assert.equal(started.status, 200)
  assert.equal(started.data.ok, true)
  assert.equal(typeof started.data.interviewId, 'string')
  assert.equal(started.data.messages.length, 1)

  const id = started.data.interviewId
  savedInterviewId = id
  const state = await call('/state', { interviewId: id })
  assert.equal(state.status, 200)
  assert.equal(state.data.phase, 'interviewing')
  assert.equal(state.data.interviewId, id)

  const ended = await call('/end', { interviewId: id })
  assert.equal(ended.status, 200)
  assert.equal(ended.data.ok, true)
  assert.equal(ended.data.phase, 'ended')
  assert.ok(Array.isArray(ended.data.transcript))

  await call('/end', { interviewId: id })
  await engine.dispose()
})

test('links interviews to a conversation session and schedules the next round', async () => {
  const sessionId = 'test-conversation-session'
  const first = await call('/start', {
    durationSec: 300,
    sessionId,
    context: '现有交付已经完成，用户希望继续调整标题与导出格式。',
  })
  assert.equal(first.status, 200)
  assert.equal(first.data.sessionId, sessionId)
  assert.equal(first.data.round, 1)
  assert.equal(first.data.hasSessionContext, true)
  assert.match(first.data.message.text, /我接上了当前这段对话/)

  const bySession = await call('/state', { sessionId })
  assert.equal(bySession.status, 200)
  assert.equal(bySession.data.interviewId, first.data.interviewId)
  assert.equal(bySession.data.sessionId, sessionId)

  await call('/end', { interviewId: first.data.interviewId })
  const second = await call('/start', {
    durationSec: 300,
    sessionId,
    context: '第二轮上下文',
    carryPrevious: true,
  })
  assert.equal(second.status, 200)
  assert.equal(second.data.round, 2)
  assert.equal(second.data.previousInterviewId, first.data.interviewId)
  assert.equal(second.data.sessionId, sessionId)

  const latest = await call('/state', { sessionId })
  assert.equal(latest.status, 200)
  assert.equal(latest.data.interviewId, second.data.interviewId)

  const delivered = await call('/delivered', { interviewId: second.data.interviewId })
  assert.equal(delivered.status, 200)
  assert.equal(typeof delivered.data.deliveredAt, 'number')
  const afterDelivered = await call('/state', { sessionId })
  assert.equal(afterDelivered.data.deliveredAt, delivered.data.deliveredAt)
  await call('/end', { interviewId: second.data.interviewId })
})

test('restores a persisted interview in a fresh engine module', async () => {
  assert.ok(savedInterviewId)
  delete globalThis[Symbol.for('dsh-task-interview/store')]
  const fresh = await import('../engine.js?restarted=1')
  const result = await call('/state', { interviewId: savedInterviewId }, 'POST', fresh)
  assert.equal(result.status, 200)
  assert.equal(result.data.phase, 'ended')
  assert.equal(result.data.interviewId, savedInterviewId)
  const second = await call('/state', { interviewId: savedInterviewId }, 'POST', fresh)
  assert.equal(second.status, 200)
  await fresh.dispose()
})

test('returns 404 for unknown interview and 405 for GET', async () => {
  const missing = await call('/state', { interviewId: 'does-not-exist' })
  assert.equal(missing.status, 404)
  assert.equal(missing.data.code, 'interview-not-found')

  const wrongMethod = await call('/state', {}, 'GET')
  assert.equal(wrongMethod.status, 405)
})

test('registers a fail-closed authenticated route', async () => {
  const host = await import('../index.js')
  let route = null
  const cleanups = []
  const ctx = {
    webServer: {
      register(options) {
        route = options
        return () => {}
      },
    },
    effect(register, _label) {
      const cleanup = register()
      if (typeof cleanup === 'function') cleanups.push(cleanup)
    },
  }
  host.apply(ctx)
  assert.equal(route.kind, 'prefix')
  assert.equal(route.path, '/task-interview/api')
  assert.equal(route.auth, 'required')
  assert.equal(typeof route.handler, 'function')
  for (const cleanup of cleanups) cleanup()
})
