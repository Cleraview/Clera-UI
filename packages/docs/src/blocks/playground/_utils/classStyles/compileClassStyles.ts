import { loadPlaygroundData } from '@/utils/playground/playgroundData'

interface ClassCompiler {
  build: (candidates: string[]) => string
}

interface TailwindSource {
  css: string
}

let pendingCompiler: Promise<ClassCompiler> | null = null

const createCompiler = async (): Promise<ClassCompiler> => {
  const [tailwind, source] = await Promise.all([
    import('tailwindcss'),
    loadPlaygroundData<TailwindSource>('tailwindSource.json'),
  ])
  return tailwind.compile(source.css)
}

const loadCompiler = () => {
  pendingCompiler ??= createCompiler().catch(error => {
    pendingCompiler = null
    throw error
  })
  return pendingCompiler
}

export const compileClassStyles = async (classes: string[]) => {
  if (!classes.length) return ''
  const compiler = await loadCompiler()
  return compiler.build(classes)
}
