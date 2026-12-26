import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'
import { createGzip } from 'node:zlib'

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
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}

const compressible = new Set([
  '.html',
  '.js',
  '.css',
  '.json',
  '.txt',
  '.xml',
  '.svg',
  '.webmanifest',
])

const longCache = pathname => pathname.startsWith('/_next/static/')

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
  const ext = extname(served)
  const gzip =
    compressible.has(ext) &&
    /\bgzip\b/.test(request.headers['accept-encoding'] ?? '')
  response.writeHead(status, {
    'content-type': types[ext] ?? 'application/octet-stream',
    'cache-control': longCache(pathname)
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=0, must-revalidate',
    ...(gzip ? { 'content-encoding': 'gzip', vary: 'Accept-Encoding' } : {}),
  })
  const stream = createReadStream(served)
  if (gzip) stream.pipe(createGzip()).pipe(response)
  else stream.pipe(response)
}).listen(Number(port), '127.0.0.1', () => {
  console.log(`Site on http://127.0.0.1:${port}`)
})
