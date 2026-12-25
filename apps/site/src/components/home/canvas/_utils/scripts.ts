import type React from 'react'
import type {
  AiState,
  TaskId,
} from '~/components/home/canvas/ai-tasks/AiTaskFrames'
import {
  AI_PROMPT,
  BRANCHES,
  MERGES,
  TASKS,
} from '~/components/home/canvas/ai-tasks/AiTaskFrames'
import type { DemoState } from '~/components/home/canvas/frames'
import type { StageMotion } from './motion'

export interface ScriptContext {
  moveTo: (target: string) => Promise<void>
  click: () => Promise<void>
  dwell: (ms: number) => Promise<void>
  timeline: (duration: number, onFrame: (time: number) => void) => Promise<void>
  motion: StageMotion
  layer: React.RefObject<HTMLDivElement | null>
}

export const playBuild = async (
  { moveTo, click, dwell, motion, layer }: ScriptContext,
  update: (patch: Partial<DemoState>) => void,
  select: (frame: string | null) => void
) => {
  const root = layer.current
  if (!root) return
  await dwell(600)
  await moveTo('notify')
  select('signup')
  await click()
  update({ notify: true })
  await motion.creep(root, ['signup-team', 'signup-usage'], { stagger: 180 })
  await moveTo('create')
  await click()
  update({ created: true })
  await dwell(1100)
  update({ created: false })
  await moveTo('upgrade')
  select('usage')
  await click()
  update({ storage: 92 })
  await motion.creep(root, ['usage-release'])
  await moveTo('publish')
  select('release')
  await click()
  update({ published: true })
  await dwell(700)
  await moveTo('team')
  select('team')
  await motion.creep(root, ['team-release'])
  await dwell(1200)
  select(null)
  await dwell(600)
}

export const playAiTasks = async (
  { moveTo, click, dwell, timeline, motion, layer }: ScriptContext,
  update: (patch: Partial<AiState>) => void,
  setTask: (
    id: TaskId,
    patch: { status?: AiState['status'][TaskId]; progress?: number }
  ) => void
) => {
  const root = layer.current
  if (!root) return
  const prompt = root.querySelector('[data-morph]')
  const node = root.querySelector('[data-demo-frame="ai"]')

  const type = async (text: string, speed = 55) => {
    let shown = -1
    await timeline(text.length * speed, time => {
      const count = Math.min(text.length, Math.floor(time / speed) + 1)
      if (count === shown) return
      shown = count
      update({ prompt: text.slice(0, count) })
    })
    update({ prompt: text })
  }

  const work = async (id: TaskId, duration = 1800) => {
    setTask(id, { status: 'working', progress: 0 })
    let shown = -1
    await timeline(duration, time => {
      const value = Math.min(100, Math.floor((time / duration) * 10) * 10)
      if (value === shown) return
      shown = value
      setTask(id, { progress: value })
    })
    setTask(id, { status: 'done', progress: 100 })
    await dwell(350)
  }

  await dwell(300)
  await moveTo('prompt')
  await click()
  update({ focused: true })
  await dwell(300)
  await type(AI_PROMPT)
  await dwell(500)
  await moveTo('generate')
  await click()
  update({ focused: false, generating: true })
  await dwell(700)
  if (prompt && node) await motion.morph(prompt, node)
  await moveTo('ai')
  await dwell(1400)
  update({ phase: 'planning' })
  await dwell(400)

  for (const [index, task] of TASKS.entries()) {
    const branch = BRANCHES[index]
    void motion.enter(root, `[data-connector="${branch}"]`)
    await motion.creep(root, [branch], { duration: 650 })
    await motion.enter(root, `[data-demo-frame="${task.id}"]`)
  }

  update({ phase: 'working' })
  await dwell(400)
  await work('copy')
  await work('hero')
  await work('analytics')
  setTask('a11y', { status: 'working', progress: 0 })
  await dwell(600)
  setTask('a11y', { progress: 50 })
  void motion.enter(root, '[data-connector="a11y-variants"]')
  await motion.creep(root, ['a11y-variants'], { duration: 650 })
  await motion.enter(root, '[data-demo-frame="variants"]')
  await work('variants', 1600)
  await work('a11y', 900)

  update({ phase: 'done' })
  await dwell(300)
  void motion.enter(
    root,
    MERGES.map(id => `[data-connector="${id}"]`).join(',')
  )
  await motion.creep(root, MERGES, { duration: 750, stagger: 120 })
  await motion.enter(root, '[data-demo-frame="summary"]')
  await dwell(700)
  await moveTo('ship')
  await click()
  update({ shipped: true })
  await dwell(2200)
}
