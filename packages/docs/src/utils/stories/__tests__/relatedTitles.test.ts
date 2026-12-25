import fs from 'fs'
import path from 'path'
import ts from 'typescript'
import { splitRelatedSentence } from '@/utils/stories/relatedSentence'

const PACKAGES = ['ui', 'charts', 'docs'].map(name =>
  path.resolve(__dirname, '../../../../..', name, 'src')
)

const filesIn = (root: string, pattern: RegExp) =>
  fs
    .readdirSync(root, { recursive: true, encoding: 'utf8' })
    .filter(file => pattern.test(file) && !file.includes('node_modules'))
    .map(file => path.join(root, file))

interface RelatedEntry {
  title: string
  text?: string
}

interface StoriesMeta {
  file: string
  title: string
  related: RelatedEntry[]
}

const propertyOf = (node: ts.ObjectLiteralExpression, name: string) =>
  node.properties.find(
    (property): property is ts.PropertyAssignment =>
      ts.isPropertyAssignment(property) && property.name.getText() === name
  )

const relatedTitles = (meta: ts.ObjectLiteralExpression) => {
  const parameters = propertyOf(meta, 'parameters')?.initializer
  if (!parameters || !ts.isObjectLiteralExpression(parameters)) return []
  const related = propertyOf(parameters, 'related')?.initializer
  if (!related || !ts.isArrayLiteralExpression(related)) return []
  return related.elements.flatMap((element): RelatedEntry[] => {
    if (ts.isStringLiteralLike(element)) return [{ title: element.text }]
    if (!ts.isObjectLiteralExpression(element)) return []
    const title = propertyOf(element, 'title')?.initializer
    const sentence = propertyOf(element, 'text')?.initializer
    if (!title || !ts.isStringLiteralLike(title)) return []
    return [
      {
        title: title.text,
        text:
          sentence && ts.isStringLiteralLike(sentence)
            ? sentence.text
            : undefined,
      },
    ]
  })
}

const isMeta = (node: ts.ObjectLiteralExpression) =>
  Boolean(propertyOf(node, 'component') ?? propertyOf(node, 'tags'))

const readStoriesMeta = (file: string): StoriesMeta | undefined => {
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  let found: StoriesMeta | undefined
  const visit = (node: ts.Node) => {
    if (found) return
    if (ts.isObjectLiteralExpression(node) && isMeta(node)) {
      const title = propertyOf(node, 'title')?.initializer
      if (title && ts.isStringLiteralLike(title))
        found = { file, title: title.text, related: relatedTitles(node) }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return found
}

const mdxTitles = (file: string) =>
  [...fs.readFileSync(file, 'utf8').matchAll(/<Meta[^>]*title="([^"]+)"/g)].map(
    match => match[1]
  )

const metas = PACKAGES.flatMap(root => filesIn(root, /\.stories\.tsx$/))
  .map(readStoriesMeta)
  .filter((meta): meta is StoriesMeta => Boolean(meta))

const knownTitles = new Set([
  ...metas.map(meta => meta.title),
  ...PACKAGES.flatMap(root => filesIn(root, /\.mdx$/)).flatMap(mdxTitles),
])

describe('parameters.related', () => {
  it('is used by at least one stories file', () => {
    expect(metas.some(meta => meta.related.length > 0)).toBe(true)
  })

  const withRelated = metas
    .filter(meta => meta.related.length > 0)
    .map(meta => [meta.title, meta] as const)

  it.each(withRelated)('%s only lists pages that exist', (_title, meta) => {
    const missing = meta.related.filter(entry => !knownTitles.has(entry.title))
    expect(missing).toEqual([])
  })

  it.each(withRelated)(
    '%s writes each sentence with exactly one link',
    (_title, meta) => {
      const broken = meta.related.filter(
        entry => entry.text !== undefined && !splitRelatedSentence(entry.text)
      )
      expect(broken).toEqual([])
    }
  )
})
