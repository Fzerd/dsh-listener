import test from 'node:test'
import assert from 'node:assert/strict'
import { briefToFollowUpPrompt, createExecutor } from '../src/client/executor.js'

function fakeSessions(entries, snapshot = {}, options = {}) {
  let promptArgs = null
  let createCalls = 0
  const binding = {
    eventSource: {
      getSnapshot() {
        return {
          entries,
          hasMore: false,
          revision: 1,
          change: { kind: 'replace', entries },
          ...snapshot,
        }
      },
    },
    session: {
      async prompt(...args) {
        promptArgs = args
        return { ok: true }
      },
    },
  }
  return {
    binding: () => (options.exposeBinding === false ? undefined : binding),
    async using(_id, _options, operation) {
      return operation({ binding })
    },
    async create() {
      createCalls += 1
      return 'new-session'
    },
    promptArgs: () => promptArgs,
    createCalls: () => createCalls,
  }
}

test('collects recent conversation text for a follow-up interview', async () => {
  const entries = [
    {
      type: 'event',
      event: {
        type: 'user/message',
        data: { role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: '把标题改成季度总结' }] },
      },
    },
    {
      type: 'event',
      event: {
        type: 'user/message',
        data: { role: 'user', source: { kind: 'skill' }, content: [{ type: 'text', text: '这是注入的技能上下文' }] },
      },
    },
    {
      type: 'event',
      event: {
        type: 'assistant/message',
        data: {
          message: { role: 'assistant', content: [{ type: 'text', text: '初稿已经改好。' }] },
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'user/message',
        data: {
          role: 'user',
          source: { kind: 'user' },
          content: [{ type: 'text', text: '请继续处理当前对话里的任务。用户刚刚通过语音访谈对现有结果提出了调整。' }],
        },
      },
    },
  ]
  const sessions = fakeSessions(entries)
  const executor = createExecutor({ get: name => (name === 'sessions' ? sessions : undefined) })

  const context = await executor.collectSessionContext('session-1')
  assert.equal(context.messageCount, 2)
  assert.equal(context.hasMore, false)
  assert.match(context.text, /用户：把标题改成季度总结/)
  assert.match(context.text, /助手：初稿已经改好。/)
  assert.doesNotMatch(context.text, /注入的技能上下文/)
  assert.doesNotMatch(context.text, /请继续处理当前对话里的任务/)
})

test('sends a follow-up adjustment into the existing conversation', async () => {
  const sessions = fakeSessions([])
  const executor = createExecutor({ get: name => (name === 'sessions' ? sessions : undefined) })
  const signal = new AbortController().signal

  const result = await executor.executeFollowUp(
    { title: '改标题', nextActions: ['更新标题并复查首页'] },
    { sessionId: 'session-1', signal },
  )

  assert.deepEqual(result, { sessionId: 'session-1', sent: true })
  assert.equal(sessions.createCalls(), 0)
  const args = sessions.promptArgs()
  assert.equal(args.length, 3)
  assert.equal(args[1], 'queue')
  assert.equal(args[2], signal)
  assert.match(args[0][0].text, /这是在已经完成的工作基础上的后续修改/)
  assert.match(args[0][0].text, /本轮调整：改标题/)
  assert.match(args[0][0].text, /更新标题并复查首页/)
})

test('uses sessions.using when no binding is retained yet', async () => {
  const entries = [
    {
      type: 'event',
      event: {
        type: 'user/message',
        data: { role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: '继续修改首页' }] },
      },
    },
  ]
  const sessions = fakeSessions(entries, {}, { exposeBinding: false })
  const executor = createExecutor({ get: name => (name === 'sessions' ? sessions : undefined) })

  const context = await executor.collectSessionContext('session-1')
  assert.match(context.text, /继续修改首页/)

  const result = await executor.executeFollowUp({ title: '继续修改' }, { sessionId: 'session-1' })
  assert.deepEqual(result, { sessionId: 'session-1', sent: true })
  assert.equal(sessions.createCalls(), 0)
})

test('follow-up prompt keeps the instruction to reference existing work', () => {
  const prompt = briefToFollowUpPrompt({ title: '调整导出', summary: '导出格式改为表格' })
  assert.match(prompt, /不是从零重做/)
  assert.match(prompt, /已经正确的部分保持不动/)
})
