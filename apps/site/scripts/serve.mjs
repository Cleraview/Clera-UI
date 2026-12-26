import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'

const [dir = 'out', port = '3000'] = process.argv.slice(2)
const root = resolve(dir)

if (!existsSync(join(root, 'index.html'))) {
  console.error(`No site build in ${root}. Run "pnpm build" first.`)
  process.exit(1)
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

const fileFor = pathname => {
  const safe = normalize(decodeURIComponent(pathname)).replace(
    /^(\.\.[/\\])+/,
    ''
  )
  const target = join(root, safe)
  if (!target.startsWith(root)) return undefined
  if (existsSync(target) && statSync(target).isFile()) return target
  const index = join(target, 'index.html')
  if (existsSync(index)) return index
  return undefined
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost')
  const file = fileFor(pathname)
  const status = file ? 200 : 404
  const served = file ?? join(root, '404.html')
  response.writeHead(status, {
    'content-type': types[extname(served)] ?? 'application/octet-stream',
  })
  createReadStream(served).pipe(response)
}).listen(Number(port), '127.0.0.1', () => {
  console.log(`Site on http://127.0.0.1:${port}`)
})
