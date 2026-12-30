'use client'

import type React from 'react'
import {
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiFileText,
  FiPackage,
  FiTerminal,
} from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import { DemoCursor } from '~/components/home/canvas/DemoCursor'
import { Caret, WINDOW, WindowBar } from '~/components/home/scene/chrome'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'

const COMMAND = 'pnpm add @clera/ui'
const CHARTS_COMMAND = 'pnpm add @clera/charts'

const OUTPUT = [
  { icon: FiPackage, text: 'Resolving packages', tone: 'text-ds-subtle' },
  { icon: FiDownload, text: '+ @clera/ui', tone: 'text-ds-default' },
  { icon: FiCheckCircle, text: 'Done in 2.1s', tone: 'text-ds-success' },
]

const CHARTS_OUTPUT = [
  { icon: FiDownload, text: '+ @clera/charts', tone: 'text-ds-default' },
  { icon: FiCheckCircle, text: 'Done in 1.4s', tone: 'text-ds-success' },
]

type Tone = 'kw' | 'str' | 'fn' | 'tag' | 'id'

const TONES: Record<Tone, string> = {
  kw: 'text-ds-primary',
  str: 'text-ds-success',
  fn: 'text-ds-info',
  tag: 'text-ds-destructive',
  id: 'text-ds-default',
}

const CODE: [string, Tone][][] = [
  [
    ['import ', 'kw'],
    ["'@clera/ui/styles.css'", 'str'],
  ],
  [
    ['import ', 'kw'],
    ['{ ThemeProvider } ', 'id'],
    ['from ', 'kw'],
    ["'@clera/ui'", 'str'],
  ],
  [],
  [
    ['export default function ', 'kw'],
    ['RootLayout', 'fn'],
    ['({ children }) {', 'id'],
  ],
  [
    ['  return ', 'kw'],
    ['<ThemeProvider>', 'tag'],
    ['{children}', 'id'],
    ['</ThemeProvider>', 'tag'],
  ],
  [['}', 'id']],
]

interface InstallState {
  command: string
  output: number
  charts: string
  chartsOutput: number
  editor: boolean
  lines: number
  copied: boolean
}

const INITIAL: InstallState = {
  command: '',
  output: 0,
  charts: '',
  chartsOutput: 0,
  editor: false,
  lines: 0,
  copied: false,
}

const FINAL: InstallState = {
  command: COMMAND,
  output: OUTPUT.length,
  charts: CHARTS_COMMAND,
  chartsOutput: CHARTS_OUTPUT.length,
  editor: true,
  lines: CODE.length,
  copied: true,
}

const SCRIPT: SceneScript<InstallState> = async ({
  update,
  moveTo,
  click,
  dwell,
  type,
}) => {
  await dwell(900)
  await type('command', COMMAND, 75)
  await dwell(600)
  for (let output = 1; output <= OUTPUT.length; output += 1) {
    update({ output })
    await dwell(650)
  }
  await dwell(700)
  await type('charts', CHARTS_COMMAND, 75)
  await dwell(600)
  for (
    let chartsOutput = 1;
    chartsOutput <= CHARTS_OUTPUT.length;
    chartsOutput += 1
  ) {
    update({ chartsOutput })
    await dwell(650)
  }
  await dwell(900)
  update({ editor: true })
  await dwell(800)
  for (let lines = 1; lines <= CODE.length; lines += 1) {
    update({ lines })
    await dwell(320)
  }
  await dwell(800)
  await moveTo('copy')
  await dwell(300)
  await click()
  update({ copied: true })
  await dwell(3000)
}

const OutputLine: React.FC<{ line: (typeof OUTPUT)[number] }> = ({ line }) => (
  <p
    className={cn(
      'flex items-center gap-space-xs motion-safe:animate-ds-fade-in',
      line.tone
    )}
  >
    <line.icon className="size-3.5 shrink-0" />
    {line.text}
  </p>
)

export const InstallScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, refs, state, reduced } = useScene(
    INITIAL,
    FINAL,
    SCRIPT,
    running
  )
  const typing = state.output === 0
  const typingCharts =
    state.output === OUTPUT.length && state.chartsOutput === 0

  return (
    <div
      ref={stage}
      className="absolute inset-0 font-(family-name:--font-code)"
    >
      <div
        data-theme="dark"
        className={cn(
          WINDOW,
          'top-14 right-[5%] left-[5%] sm:right-[14%] sm:left-[6%]'
        )}
      >
        <WindowBar title="Terminal" icon={FiTerminal} />
        <div className="flex min-h-28 flex-col gap-1.5 p-space-md text-ds-body-sm sm:min-h-36 sm:p-space-lg">
          <p className="text-ds-default">
            <span className="text-ds-success">~/app</span>
            <span className="text-ds-subtle"> $ </span>
            {state.command}
            {typing && (
              <Caret key={state.command.length} className="w-[0.55em]" />
            )}
          </p>
          {OUTPUT.slice(0, state.output).map(line => (
            <OutputLine key={line.text} line={line} />
          ))}
          {state.output === OUTPUT.length && (
            <p className="text-ds-default">
              <span className="text-ds-success">~/app</span>
              <span className="text-ds-subtle"> $ </span>
              {state.charts}
              {typingCharts && (
                <Caret key={state.charts.length} className="w-[0.55em]" />
              )}
            </p>
          )}
          {CHARTS_OUTPUT.slice(0, state.chartsOutput).map(line => (
            <OutputLine key={line.text} line={line} />
          ))}
        </div>
      </div>

      {state.editor && (
        <div
          className={cn(
            WINDOW,
            'top-[48%] right-[5%] -bottom-8 left-[10%] origin-top-left sm:-right-8 motion-safe:animate-ds-scale-in sm:left-[20%] lg:top-[52%]'
          )}
        >
          <WindowBar title="app/layout.tsx" icon={FiFileText}>
            <span
              data-demo-target="copy"
              className={cn(
                'mr-10 ml-auto inline-flex sm:mr-14 items-center gap-1 rounded-md border px-space-sm py-0.5 font-(family-name:--font-sans) text-ds-label-sm transition-colors',
                state.copied
                  ? 'border-ds-success bg-ds-success text-ds-success'
                  : 'border-ds-default text-ds-subtle'
              )}
            >
              {state.copied ? (
                <FiCheck className="size-3.5" />
              ) : (
                <FiCopy className="size-3.5" />
              )}
              {state.copied ? 'Copied' : 'Copy'}
            </span>
          </WindowBar>
          <div className="flex flex-col p-space-md text-ds-body-sm leading-6 whitespace-pre sm:p-space-lg">
            {CODE.slice(0, state.lines).map((line, index) => (
              <p
                key={`line-${index + 1}`}
                className="flex gap-space-md motion-safe:animate-ds-fade-in"
              >
                <span className="w-4 shrink-0 text-right text-ds-subtle select-none">
                  {index + 1}
                </span>
                <span className="min-w-0 overflow-hidden">
                  {line.map(([text, tone]) => (
                    <span key={text} className={TONES[tone]}>
                      {text}
                    </span>
                  ))}
                </span>
              </p>
            ))}
            {!reduced && state.lines < CODE.length && (
              <Caret
                key={state.lines}
                className="ml-8 w-[0.55em] text-ds-default"
              />
            )}
          </div>
        </div>
      )}

      <DemoCursor refs={refs} name="You" />
    </div>
  )
}
