import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import { THEMES, shotName } from './shoot.mjs'

const padTo = (png, width, height) => {
  if (png.width === width && png.height === height) return png
  const padded = new PNG({ width, height, fill: true })
  padded.data.fill(0)
  PNG.bitblt(png, padded, 0, 0, png.width, png.height, 0, 0)
  return padded
}

const diffShots = (basePath, currentPath, diffPath) => {
  const base = PNG.sync.read(readFileSync(basePath))
  const current = PNG.sync.read(readFileSync(currentPath))
  const width = Math.max(base.width, current.width)
  const height = Math.max(base.height, current.height)
  const diff = new PNG({ width, height })
  const pixels = pixelmatch(
    padTo(base, width, height).data,
    padTo(current, width, height).data,
    diff.data,
    width,
    height,
    { threshold: 0.1 }
  )
  const resized = base.width !== current.width || base.height !== current.height
  if (pixels > 0 || resized) writeFileSync(diffPath, PNG.sync.write(diff))
  return { pixels, resized, total: width * height }
}

const escape = value =>
  String(value).replace(
    /[&<>"]/g,
    char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]
  )

const figure = (label, src) =>
  src
    ? `<figure><figcaption>${label}</figcaption><a href="${src}" target="_blank"><img src="${src}" loading="lazy" alt="${label}"></a></figure>`
    : `<figure><figcaption>${label}</figcaption><p class="none">None</p></figure>`

const renderReport = ({ base, rows, failed }) => {
  const changed = rows.filter(row => row.status === 'changed')
  const added = rows.filter(row => row.status === 'added')
  const removed = rows.filter(row => row.status === 'removed')
  const section = (title, list) =>
    list.length
      ? `<h2>${title} (${list.length})</h2>${list
          .map(
            row => `<section>
  <h3>${escape(row.title)} / ${escape(row.name)} <span class="theme">${row.theme}</span></h3>
  <p class="meta">${escape(row.id)}${row.detail ? ` · ${escape(row.detail)}` : ''}</p>
  <div class="shots">${figure('Base', row.baseSrc)}${figure('Current', row.currentSrc)}${figure('Diff', row.diffSrc)}</div>
</section>`
          )
          .join('\n')}`
      : ''
  const failures = Object.entries(failed)
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Visual changes against ${escape(base)}</title>
<style>
  body { font: 14px/1.5 system-ui, sans-serif; margin: 24px; color: #1f2328; background: #fff; }
  h1 { font-size: 20px; margin: 0 0 4px; }
  h2 { font-size: 16px; margin: 32px 0 8px; border-bottom: 1px solid #d0d7de; padding-bottom: 4px; }
  h3 { font-size: 14px; margin: 0; }
  section { margin: 16px 0 24px; }
  .meta, .summary { color: #59636e; margin: 2px 0 8px; }
  .theme { font-weight: normal; color: #59636e; border: 1px solid #d0d7de; border-radius: 4px; padding: 0 6px; margin-left: 6px; }
  .shots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  figure { margin: 0; }
  figcaption { font-weight: 600; margin-bottom: 4px; }
  img { max-width: 100%; border: 1px solid #d0d7de; background: repeating-conic-gradient(#f6f8fa 0% 25%, #fff 0% 50%) 50% / 16px 16px; }
  .none { color: #59636e; }
  a:focus-visible { outline: 2px solid #0969da; outline-offset: 2px; }
</style>
</head>
<body>
<h1>Visual changes against ${escape(base)}</h1>
<p class="summary">${changed.length} changed, ${added.length} added, ${removed.length} removed${failures.length ? `, ${failures.length} failed to render` : ''}</p>
${rows.length ? '' : '<p>No visual changes.</p>'}
${section('Changed', changed)}
${section('Added', added)}
${section('Removed', removed)}
${
  failures.length
    ? `<h2>Failed to render (${failures.length})</h2><ul>${failures
        .map(
          ([id, message]) =>
            `<li><strong>${escape(id)}</strong>: ${escape(message)}</li>`
        )
        .join('')}</ul>`
    : ''
}
</body>
</html>
`
}

export const compare = ({
  base,
  baseShots,
  currentShots,
  baseStories,
  currentStories,
  skipped,
  failed,
  reportDir,
  tolerance = 0,
}) => {
  rmSync(reportDir, { recursive: true, force: true })
  for (const dir of ['base', 'current', 'diff'])
    mkdirSync(join(reportDir, dir), { recursive: true })

  const byId = new Map()
  for (const story of [...baseStories, ...currentStories])
    byId.set(story.id, story)
  const inBase = new Set(baseStories.map(story => story.id))
  const inCurrent = new Set(currentStories.map(story => story.id))

  const rows = []
  for (const [id, story] of [...byId].sort(([a], [b]) => a.localeCompare(b))) {
    if (skipped.has(id) || failed[id]) continue
    for (const theme of THEMES) {
      const file = shotName(id, theme)
      const basePath = join(baseShots, file)
      const currentPath = join(currentShots, file)
      const hasBase = inBase.has(id) && existsSync(basePath)
      const hasCurrent = inCurrent.has(id) && existsSync(currentPath)
      const row = { id, theme, title: story.title, name: story.name }

      if (hasBase && hasCurrent) {
        const result = diffShots(
          basePath,
          currentPath,
          join(reportDir, 'diff', file)
        )
        if (!result.resized && result.pixels / result.total <= tolerance)
          continue
        rows.push({
          ...row,
          status: 'changed',
          detail: result.resized
            ? 'size changed'
            : `${((result.pixels / result.total) * 100).toFixed(2)}% of pixels`,
          diffSrc: `diff/${file}`,
        })
      } else if (hasCurrent) {
        rows.push({ ...row, status: 'added' })
      } else if (hasBase) {
        rows.push({ ...row, status: 'removed' })
      } else {
        continue
      }

      const last = rows[rows.length - 1]
      if (hasBase) {
        copyFileSync(basePath, join(reportDir, 'base', file))
        last.baseSrc = `base/${file}`
      }
      if (hasCurrent) {
        copyFileSync(currentPath, join(reportDir, 'current', file))
        last.currentSrc = `current/${file}`
      }
    }
  }

  writeFileSync(
    join(reportDir, 'index.html'),
    renderReport({ base, rows, failed })
  )
  return {
    changed: rows.filter(row => row.status === 'changed').length,
    added: rows.filter(row => row.status === 'added').length,
    removed: rows.filter(row => row.status === 'removed').length,
    failed: Object.keys(failed).length,
  }
}
