/**
 * Browser-side client for the task-interview Host API.
 *
 * All endpoints live under `/task-interview/api/` on the DSH web origin.
 * `chat` and `conclude` answer with a Server-Sent-Events stream of JSON events
 * (`data: {...}` lines), one event per `onEvent` call. The returned promise
 * rejects with an Error carrying `.code` when the stream reports an error.
 */

const API_PATH = 'task-interview/api/'

function baseUrl() {
  const href = typeof document !== 'undefined' && document.baseURI ? document.baseURI : 'http://127.0.0.1:3080/'
  return new URL(API_PATH, href).href
}

function endpoint(name) {
  return new URL(name, baseUrl()).href
}

async function postJson(name, body, signal) {
  const response = await fetch(endpoint(name), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body ?? {}),
    signal,
  })
  const text = await response.text()
  let payload
  try {
    payload = text.length > 0 ? JSON.parse(text) : {}
  } catch {
    throw new ApiError('bad-response', `服务返回了无法解析的内容（HTTP ${response.status}）`, false)
  }
  if (!response.ok || payload.ok === false) {
    throw new ApiError(payload.code ?? 'http-error', payload.message ?? `请求失败（HTTP ${response.status}）`, payload.retryable !== false)
  }
  return payload
}

export class ApiError extends Error {
  constructor(code, message, retryable) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.retryable = retryable !== false
  }
}

/**
 * POST one endpoint and read its SSE event stream.
 * @param {string} name endpoint file name
 * @param {object} body request payload
 * @param {{ signal?: AbortSignal, onEvent?: (event: object) => void }} options
 */
async function postStream(name, body, options = {}) {
  const { signal, onEvent } = options
  const response = await fetch(endpoint(name), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body ?? {}),
    signal,
  })
  if (!response.ok || response.headers.get('content-type')?.includes('application/json')) {
    // Validation errors come back as JSON even on the streaming endpoints.
    const text = await response.text()
    let payload = {}
    try { payload = text.length > 0 ? JSON.parse(text) : {} } catch { payload = {} }
    throw new ApiError(payload.code ?? 'http-error', payload.message ?? `请求失败（HTTP ${response.status}）`, payload.retryable !== false)
  }
  if (response.body === null) throw new ApiError('bad-response', '服务没有返回数据流', true)

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let failure = null
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    let boundary = buffer.indexOf('\n\n')
    while (boundary !== -1) {
      const frame = buffer.slice(0, boundary)
      buffer = buffer.slice(boundary + 2)
      for (const line of frame.split('\n')) {
        if (!line.startsWith('data:')) continue
        const data = line.slice(5).trim()
        if (data.length === 0) continue
        let event
        try { event = JSON.parse(data) } catch { continue }
        if (event.type === 'error' && failure === null) {
          failure = new ApiError(event.code ?? 'stream-error', event.message ?? '服务出错', event.retryable !== false)
        }
        if (onEvent) onEvent(event)
        if (event.type === 'error') {
          try { await reader.cancel() } catch { /* already closed */ }
          throw failure
        }
      }
      boundary = buffer.indexOf('\n\n')
    }
  }
  if (failure !== null) throw failure
}

export function createInterviewApi() {
  return {
    /** Start a new interview. @param {{ durationSec: number }} request */
    startInterview(request, signal) {
      return postJson('start', request, signal)
    },
    /** Send one user turn. */
    chat(request, options) {
      return postStream('chat', request, options)
    },
    /** Ask for the conclusion document (only allowed once the duration elapsed). */
    conclude(request, options) {
      return postStream('conclude', request, options)
    },
    /** Generate the full requirement Markdown document from the interview. */
    document(request, options) {
      return postStream('document', request, options)
    },
    /** End the interview at the user's request. */
    endInterview(request, signal) {
      return postJson('end', request, signal)
    },
    /** Read one interview snapshot (reconnect / reload support). */
    getSnapshot(interviewIdOrRequest, signal) {
      const request = interviewIdOrRequest && typeof interviewIdOrRequest === 'object'
        ? interviewIdOrRequest
        : { interviewId: interviewIdOrRequest }
      return postJson('state', request, signal)
    },
    /** Read the latest interview of a DSH conversation. */
    getSnapshotForSession(sessionId, signal) {
      return postJson('state', { sessionId }, signal)
    },
    /** Remember that this round's brief was sent back to the conversation. */
    markDelivered(request, signal) {
      return postJson('delivered', request, signal)
    },
    /** Create a project directory on the Host (native picker has no browse capability). */
    createProjectDir(request, signal) {
      return postJson('project/create', request, signal)
    },
    /** Host home directory, used as the default parent for a new project. */
    home(signal) {
      return postJson('home', {}, signal)
    },
    /** Diagnostic health probe. */
    health(signal) {
      return postJson('health', {}, signal)
    },
  }
}
