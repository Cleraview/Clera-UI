import type { HookCard } from '@/blocks/landing/previews/hooks/_types'

export const HOOK_CARDS: HookCard[] = [
  {
    name: 'useCopyToClipboard',
    lines: [
      [
        ['k', 'const '],
        ['p', '{ '],
        ['v', 'copied '],
        ['p', '} ='],
      ],
      [
        ['f', '  useCopyToClipboard'],
        ['p', '()'],
      ],
    ],
    from: 'false',
    to: 'true',
  },
  {
    name: 'useFilePicker',
    lines: [
      [
        ['k', 'const '],
        ['p', '{ '],
        ['v', 'files '],
        ['p', '} ='],
      ],
      [
        ['f', '  useFilePicker'],
        ['p', '({ '],
        ['v', 'accept'],
        ['p', ' })'],
      ],
    ],
    from: '[]',
    to: '[report.pdf]',
  },
  {
    name: 'useUploadQueue',
    lines: [
      [
        ['k', 'const '],
        ['p', '{ '],
        ['v', 'items '],
        ['p', '} ='],
      ],
      [
        ['f', '  useUploadQueue'],
        ['p', '('],
        ['v', 'upload'],
        ['p', ')'],
      ],
    ],
    from: '0%',
    to: '100%',
    bar: true,
  },
  {
    name: 'useElementSize',
    lines: [
      [
        ['k', 'const '],
        ['p', '{ '],
        ['v', 'width, height '],
        ['p', '} ='],
      ],
      [
        ['f', '  useElementSize'],
        ['p', '('],
        ['v', 'ref'],
        ['p', ')'],
      ],
    ],
    from: '0 × 0',
    to: '320 × 180',
  },
  {
    name: 'useInView',
    lines: [
      [
        ['k', 'const '],
        ['v', 'inView '],
        ['p', '='],
      ],
      [
        ['f', '  useInView'],
        ['p', '('],
        ['v', 'ref'],
        ['p', ')'],
      ],
    ],
    from: 'false',
    to: 'true',
  },
  {
    name: 'useScrollSpy',
    lines: [
      [
        ['k', 'const '],
        ['v', '{ activeId } '],
        ['p', '='],
      ],
      [
        ['f', '  useScrollSpy'],
        ['p', '('],
        ['v', 'ids'],
        ['p', ')'],
      ],
    ],
    from: 'intro',
    to: 'usage',
  },
  {
    name: 'useMediaQuery',
    lines: [
      [
        ['k', 'const '],
        ['v', 'wide '],
        ['p', '='],
      ],
      [
        ['f', '  useMediaQuery'],
        ['p', '('],
        ['s', "'(min-width: 768px)'"],
        ['p', ')'],
      ],
    ],
    from: 'false',
    to: 'true',
  },
  {
    name: 'useScrollProgress',
    lines: [
      [
        ['k', 'const '],
        ['v', 'progress '],
        ['p', '='],
      ],
      [
        ['f', '  useScrollProgress'],
        ['p', '('],
        ['v', 'ref'],
        ['p', ')'],
      ],
    ],
    from: '0',
    to: '1',
    bar: true,
  },
  {
    name: 'useBurst',
    lines: [
      [
        ['k', 'const '],
        ['p', '{ '],
        ['v', 'fire '],
        ['p', '} ='],
      ],
      [
        ['f', '  useBurst'],
        ['p', '()'],
      ],
    ],
    from: "'idle'",
    to: "'playing'",
  },
  {
    name: 'usePresence',
    lines: [
      [
        ['k', 'const '],
        ['p', '{ '],
        ['v', 'phase '],
        ['p', '} ='],
      ],
      [
        ['f', '  usePresence'],
        ['p', '('],
        ['v', 'open'],
        ['p', ')'],
      ],
    ],
    from: "'entering'",
    to: "'entered'",
  },
  {
    name: 'useReducedMotion',
    lines: [
      [
        ['k', 'const '],
        ['v', 'reduced '],
        ['p', '='],
      ],
      [
        ['f', '  useReducedMotion'],
        ['p', '()'],
      ],
    ],
    from: 'false',
    to: 'true',
  },
  {
    name: 'useControllableState',
    lines: [
      [
        ['k', 'const '],
        ['p', '['],
        ['v', 'value'],
        ['p', '] ='],
      ],
      [
        ['f', '  useControllableState'],
        ['p', '('],
        ['v', 'props'],
        ['p', ')'],
      ],
    ],
    from: "'day'",
    to: "'week'",
  },
  {
    name: 'useIsomorphicLayoutEffect',
    lines: [
      [
        ['f', 'useIsomorphicLayoutEffect'],
        ['p', '('],
      ],
      [
        ['p', '  () => '],
        ['f', 'measure'],
        ['p', '(), [])'],
      ],
    ],
    from: 'server',
    to: 'browser',
  },
  {
    name: 'useTextHighlight',
    lines: [
      [
        ['f', 'useTextHighlight'],
        ['p', '('],
      ],
      [
        ['v', '  ref'],
        ['p', ', ['],
        ['s', "'button'"],
        ['p', '])'],
      ],
    ],
    from: '0 marks',
    to: '3 marks',
  },
]
