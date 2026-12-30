import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'

const CONTENT_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
}

const respond = (rootDir, request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost')
  const file = path.join(rootDir, pathname === '/' ? 'index.html' : pathname)
  if (!fs.existsSync(file)) {
    response.writeHead(404).end()
    return
  }
  const type = CONTENT_TYPES[path.extname(file)] ?? 'application/octet-stream'
  response.writeHead(200, { 'Content-Type': type }).end(fs.readFileSync(file))
}

export const serve = async rootDir => {
  const server = http.createServer((request, response) =>
    respond(rootDir, request, response)
  )
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    close: () => server.close(),
  }
}
