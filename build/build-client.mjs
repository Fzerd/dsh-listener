/**
 * Build the browser half of the task-interview plugin into a single
 * ModuleLoader module (client.js). Sources live in task-brief/src/client.
 *
 * - CSS comes from styles/base.css plus styles/page.css (owned by ui-interview).
 * - pages/InterviewPage.jsx (owned by ui-interview) and voice.jsx (owned by
 *   voice-capture) are wired through generated shims so the bundle builds even
 *   before those files land.
 * - Runtime dependencies: only `react`, resolved by the DSH client module loader.
 */
import { build } from 'esbuild'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const pkgDir = join(root, 'task-brief')
const srcDir = join(pkgDir, 'src', 'client')
const outFile = join(pkgDir, 'client.js')
const pkgJson = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'))
const moduleId = pkgJson.name

function ensureShim(name, target, fallback, importName) {
  const shimPath = join(srcDir, name)
  if (existsSync(join(srcDir, target))) {
    writeFileSync(shimPath, `export { ${importName} } from './${target}'\n`)
  } else {
    writeFileSync(shimPath, fallback)
  }
}

ensureShim(
  'generated-page.jsx',
  'pages/InterviewPage.jsx',
  `import * as React from 'react'
export default function InterviewPagePlaceholder() {
  return React.createElement('div', { className: 'tb-loading' },
    React.createElement('h1', null, '任务布置'),
    React.createElement('p', null, '需求访谈界面正在构建中，请稍后刷新页面。'))
}
`,
  'default',
)

ensureShim(
  'generated-voice.js',
  'voice.jsx',
  `export function createVoiceFeature() {
  return {
    getSnapshot: () => ({ supported: false, readiness: 'unavailable', preparation: null, listening: false, transcribing: false, interimText: '', level: 0, error: '语音模块尚未加载', language: 'zh', languages: ['zh'], ttsSupported: false, ttsEnabled: false, speaking: false }),
    subscribe: () => () => {},
    actions: { prepare() {}, startListening() {}, stopListening() {}, cancelListening() {}, setLanguage() {}, setTranscriptHandler() {}, speak() {}, stopSpeaking() {}, toggleTts() {} },
  }
}
`,
  'createVoiceFeature',
)

const cssParts = [join(srcDir, 'styles', 'base.css'), join(srcDir, 'styles', 'page.css')]
  .filter(existsSync)
  .map(file => readFileSync(file, 'utf8'))
const css = `/* dsh-task-interview */\n${cssParts.join('\n')}`
writeFileSync(join(srcDir, 'generated-css.js'), `export default ${JSON.stringify(css)}\n`)

const result = await build({
  entryPoints: [join(srcDir, 'entry.jsx')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['es2020'],
  jsx: 'transform',
  loader: { '.js': 'jsx', '.jsx': 'jsx' },
  external: ['react'],
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
})

const body = result.outputFiles[0].text
const wrapped = `window.__ModuleLoader__.load({
\tid: ${JSON.stringify(moduleId)},
\tfactory: (require) => {
\t\tvar module = { exports: {} };
\t\tvar exports = module.exports;
${body}
\t\treturn module.exports;
\t}
});
`
writeFileSync(outFile, wrapped)
console.log(`[build-client] wrote ${outFile} (${(wrapped.length / 1024).toFixed(1)} KiB)`)
