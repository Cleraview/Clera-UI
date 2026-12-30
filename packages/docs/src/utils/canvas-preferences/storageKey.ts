export type CanvasStorageEnvironment = 'dev' | 'prod'

export const canvasStorageEnvironment = (
  nodeEnv: string | undefined = process.env.NODE_ENV
): CanvasStorageEnvironment => (nodeEnv === 'production' ? 'prod' : 'dev')

export const canvasStorageKey = (
  environment: CanvasStorageEnvironment = canvasStorageEnvironment()
) => `clera:${environment}:canvas-preferences`
