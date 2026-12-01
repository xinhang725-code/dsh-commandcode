import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import { once } from 'node:events'

export interface RecordedRequest {
  method: string
  path: string
  headers: IncomingMessage['headers']
  body?: unknown
  rawBody: string
}

export interface MockGateway {
  readonly server: Server
  readonly port: number
  readonly baseURL: string
  readonly requests: RecordedRequest[]
  close(): Promise<void>
}

const activeServers = new Set<Server>()

export async function startMockGateway(
  handler: (req: RecordedRequest, res: ServerResponse) => void | Promise<void>,
): Promise<MockGateway> {
  const requests: RecordedRequest[] = []
  const server = createServer((req, res) => {
    let rawBody = ''
    req.on('data', chunk => { rawBody += chunk })
    req.on('end', () => {
      let parsed: unknown
      if (rawBody) {
        try { parsed = JSON.parse(rawBody) }
        catch { parsed = undefined }
      }
      const record: RecordedRequest = {
        method: req.method ?? 'GET',
        path: req.url ?? '/',
        headers: req.headers,
        rawBody,
        ...(parsed === undefined ? {} : { body: parsed }),
      }
      requests.push(record)
      void Promise.resolve(handler(record, res)).catch(error => {
        if (!res.headersSent) {
          res.writeHead(500, { 'content-type': 'application/json' })
          res.end(JSON.stringify({ error: { message: error instanceof Error ? error.message : String(error) } }))
        }
      })
    })
  })
  activeServers.add(server)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  const port = typeof address === 'object' && address ? address.port : 0
  return {
    server,
    port,
    baseURL: `http://127.0.0.1:${port}/provider/v1`,
    requests,
    close: () => closeServer(server),
  }
}

async function closeServer(server: Server): Promise<void> {
  activeServers.delete(server)
  server.closeAllConnections()
  await new Promise<void>(resolve => {
    server.close(() => resolve())
  })
}

export async function closeMockGateways(): Promise<void> {
  const servers = [...activeServers]
  await Promise.all(servers.map(closeServer))
}

export function writeOpenAiSse(
  res: ServerResponse,
  text: string,
  usage = { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
): void {
  res.writeHead(200, { 'content-type': 'text/event-stream' })
  res.write(`data: ${JSON.stringify({ choices: [{ index: 0, delta: { role: 'assistant', content: text }, finish_reason: null }] })}\n\n`)
  res.write(`data: ${JSON.stringify({ choices: [{ index: 0, delta: {}, finish_reason: 'stop' }], usage })}\n\n`)
  res.end('data: [DONE]\n\n')
}

export function writeAnthropicSse(res: ServerResponse, text: string): void {
  res.writeHead(200, { 'content-type': 'text/event-stream' })
  const events: Array<[string, Record<string, unknown>]> = [
    ['message_start', { type: 'message_start', message: { id: 'msg_1', type: 'message', role: 'assistant', content: [], model: 'claude-sonnet-4-6', stop_reason: null, usage: { input_tokens: 20, output_tokens: 0, cache_read_input_tokens: 5, cache_creation_input_tokens: 0 } } }],
    ['content_block_start', { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }],
    ['content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text } }],
    ['content_block_stop', { type: 'content_block_stop', index: 0 }],
    ['message_delta', { type: 'message_delta', delta: { stop_reason: 'end_turn', stop_sequence: null }, usage: { output_tokens: 7 } }],
    ['message_stop', { type: 'message_stop' }],
  ]
  for (const [name, payload] of events) {
    res.write(`event: ${name}\ndata: ${JSON.stringify(payload)}\n\n`)
  }
  res.end()
}
