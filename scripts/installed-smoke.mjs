/** Exercise an installed dsh-commandcode package through Cordis's real package resolver. */
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { join, resolve } from 'node:path'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { createServer } from 'node:http'
import { once } from 'node:events'

const consumer = resolve(process.argv[2] ?? '.')
const require = createRequire(resolve(consumer, 'package.json'))
const entry = require.resolve('dsh-commandcode')
const fromPlugin = createRequire(entry)
const load = id => import(pathToFileURL(fromPlugin.resolve(id)).href)
const { Context } = await load('@deepseek-ai/cordis')
const { default: Loader } = await import(pathToFileURL(require.resolve('@deepseek-ai/cordis-plugin-loader')).href)
const { createUserMessage } = await load('@deepseek-ai/dsh-llm')

const requests = []
const server = createServer((request, response) => {
  let body = ''
  request.on('data', chunk => { body += chunk })
  request.on('end', () => {
    requests.push({ path: request.url, headers: request.headers, body: body ? JSON.parse(body) : undefined })
    if (request.url.endsWith('/models')) {
      response.writeHead(200, { 'content-type': 'application/json' })
      response.end(JSON.stringify({
        object: 'list',
        data: [
          {
            id: 'recursive/flint-v1.0:free',
            name: 'Flint v1.0 (Free)',
            context_length: 200000,
            supported_endpoints: ['/chat/completions', '/responses'],
          },
          {
            id: 'deepseek/deepseek-v4.1',
            name: 'DeepSeek V4.1',
            context_length: 1000000,
            supported_endpoints: ['/chat/completions', '/responses', '/messages'],
          },
        ],
      }))
    } else {
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      for (const event of [
        { choices: [{ delta: { role: 'assistant', content: 'commandcode-ok' }, index: 0, finish_reason: null }] },
        { choices: [{ delta: {}, index: 0, finish_reason: 'stop' }], usage: { prompt_tokens: 12, completion_tokens: 4, total_tokens: 16 } },
      ]) response.write(`data: ${JSON.stringify(event)}\n\n`)
      response.end('data: [DONE]\n\n')
    }
  })
})

const ctx = new Context()
const previous = { key: process.env.CC_INSTALL_TEST_KEY, home: process.env.DSH_HOME, fetch: globalThis.fetch }
const smokeHome = await mkdtemp(join(tmpdir(), 'dsh-cc-installed-'))
process.env.DSH_HOME = smokeHome
process.env.CC_INSTALL_TEST_KEY = 'cc-smoke-fixture-key'

globalThis.fetch = (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input))
  if (url.hostname !== '127.0.0.1') throw new Error(`Unexpected smoke request: ${url.origin}`)
  return previous.fetch(input, init)
}

try {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = `http://127.0.0.1:${server.address().port}/provider/v1`
  ctx.baseUrl = pathToFileURL(resolve(consumer, 'package.json')).href
  await ctx.plugin(Loader)
  await ctx.loader.create({ name: '@deepseek-ai/dsh-llm' })
  const adapterId = await ctx.loader.create({
    name: 'dsh-commandcode',
    config: {
      apiKeyEnv: 'CC_INSTALL_TEST_KEY',
      baseURL: base,
      freeBaseURL: base,
      freeEnabled: true,
      zdrEnabled: true,
      streamIdleTimeoutMs: 5000,
    },
  })
  await ctx.loader.await()
  const adapterEntry = ctx.loader.resolve(adapterId)
  assert.ok(adapterEntry.fiber, 'the installed adapter must mount')
  assert.deepEqual(ctx.llm.listProviders().map(provider => provider.id).sort(), ['dsh-commandcode', 'dsh-commandcode-free'])
  const configurable = ctx.llm.listConfigurableProviders()
  assert.deepEqual(configurable.map(entry => entry.provider).sort(), ['dsh-commandcode', 'dsh-commandcode-free'])
  assert.ok(configurable.every(entry => entry.settingsNs === adapterEntry.options.id), JSON.stringify(configurable))

  const freeModels = await ctx.llm.listModels('dsh-commandcode-free')
  assert.ok(freeModels.some(model => model.id === 'recursive/flint-v1.0:free'), 'free route must expose :free model')
  assert.ok(!freeModels.some(model => model.id === 'deepseek/deepseek-v4.1'), 'free route must exclude paid models')

  const mainModels = await ctx.llm.listModels('dsh-commandcode')
  assert.ok(mainModels.some(model => model.id === 'deepseek/deepseek-v4.1'))
  assert.ok(mainModels.some(model => model.id === 'recursive/flint-v1.0:free'))

  const mainChunks = []
  for await (const chunk of ctx.llm.stream({
    provider: 'dsh-commandcode',
    model: 'deepseek/deepseek-v4.1',
    messages: [createUserMessage({ content: [{ type: 'text', text: 'hello' }], source: { kind: 'plugin', plugin: 'installed-smoke' } })],
    sessionId: 'smoke-main-session',
  })) mainChunks.push(chunk)
  assert.ok(mainChunks.some(chunk => chunk.type === 'text-delta' && chunk.text === 'commandcode-ok'), JSON.stringify(mainChunks))

  const freeChunks = []
  for await (const chunk of ctx.llm.stream({
    provider: 'dsh-commandcode-free',
    model: 'recursive/flint-v1.0:free',
    messages: [createUserMessage({ content: [{ type: 'text', text: 'hello free' }], source: { kind: 'plugin', plugin: 'installed-smoke' } })],
    sessionId: 'smoke-free-session',
  })) freeChunks.push(chunk)
  assert.ok(freeChunks.some(chunk => chunk.type === 'text-delta' && chunk.text === 'commandcode-ok'), JSON.stringify(freeChunks))

  const completions = requests.filter(request => request.path === '/provider/v1/chat/completions')
  assert.equal(completions.length, 2)
  assert.ok(completions.every(request => request.headers.authorization === 'Bearer cc-smoke-fixture-key'))
  assert.ok(completions.every(request => request.headers['x-cmd-zdr'] === '1'))
  assert.ok(completions.every(request => request.headers['user-agent']?.startsWith('deepseek-harness/')))

  const ledgerFile = join(smokeHome, 'cache', 'dsh-commandcode', 'usage-ledger.json')
  let ledgerRaw
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      ledgerRaw = await readFile(ledgerFile, 'utf8')
      const parsed = JSON.parse(ledgerRaw)
      if ((parsed.accounts?.CC_INSTALL_TEST_KEY?.rows?.length ?? 0) >= 2) break
    } catch { /* Wait briefly for async atomic ledger flush. */ }
    await new Promise(resolve => setTimeout(resolve, 25))
  }
  assert.ok(ledgerRaw, 'usage ledger file must be persisted on disk')
  const ledger = JSON.parse(ledgerRaw)
  const accountLedger = ledger.accounts?.CC_INSTALL_TEST_KEY
  assert.ok(accountLedger, 'usage ledger must persist recorded turns')
  assert.equal(accountLedger.rows.length, 2)
  assert.equal(accountLedger.freeDaily?.used, 1)
  assert.ok(accountLedger.rows.some(row => row.model === 'recursive/flint-v1.0:free' && row.requests === '1'))

  await adapterEntry.fiber.dispose()
  assert.deepEqual(ctx.llm.listProviders(), [])
  assert.deepEqual(ctx.llm.listConfigurableProviders(), [])
  console.log('PASS: installed package resolution, configurable directory, dual catalogs/routes, :free & paid streaming, ZDR header, attribution, ledger persistence, unload')
} finally {
  await ctx.fiber.dispose()
  globalThis.fetch = previous.fetch
  if (previous.key === undefined) delete process.env.CC_INSTALL_TEST_KEY
  else process.env.CC_INSTALL_TEST_KEY = previous.key
  if (previous.home === undefined) delete process.env.DSH_HOME
  else process.env.DSH_HOME = previous.home
  await rm(smokeHome, { recursive: true, force: true })
  server.closeAllConnections()
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
}
