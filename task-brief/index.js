/**
 * Host half of the 任务布置 (task interview) plugin.
 *
 * Registers one prefix route (`/task-interview/api/…`) on the DSH web server.
 * The DSH Web server applies cookie + origin authentication to this route and
 * the plugin additionally declares `auth: 'required'` so old releases fail
 * closed when the host does not understand route authentication.
 */
import * as engine from './engine.js'

const ROUTE = '/task-interview/api'

export const inject = ['webServer']

export function apply(ctx) {
  const disposeRoute = ctx.webServer.register({
    kind: 'prefix',
    path: ROUTE,
    auth: 'required',
    handler: (req, res) => {
      void dispatch(ctx, req, res)
    },
  })
  ctx.effect(() => disposeRoute, 'task-interview: api route')
  ctx.effect(() => () => {
    void engine.dispose()
  }, 'task-interview: engine cleanup')
}

function errorStatus(error) {
  const code = error && typeof error === 'object' ? error.code : undefined
  if (code === 'bad-request' || code === 'bad-duration') return 400
  if (code === 'payload-too-large') return 413
  return 500
}

async function dispatch(ctx, req, res) {
  try {
    await engine.handle(ctx, req, res, ROUTE)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    try {
      if (!res.headersSent) {
        res.writeHead(errorStatus(error), { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
      }
      if (!res.writableEnded) {
        res.end(JSON.stringify({
          ok: false,
          code: (error && error.code) || 'engine-error',
          message: error && error.code === 'bad-request' ? message : '服务内部错误，请稍后重试',
          retryable: true,
        }))
      }
    } catch {
      // The response may already be gone (client disconnected).
    }
  }
}
