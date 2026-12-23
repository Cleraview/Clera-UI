export const animatedNumberArgTypes = {
  value: {
    description:
      'The number to show. A change rolls the old value out and the new one in.',
    table: { type: { summary: 'number' } },
  },
  format: {
    description:
      'Turns the number into what is shown, for example `1.2K` or `1,280`.',
    table: {
      type: { summary: '(value: number) => ReactNode' },
      defaultValue: { summary: 'String(value)' },
    },
  },
  className: {
    description: 'Additional classes for the wrapper.',
    table: { type: { summary: 'string' } },
  },
}

export const burstArgTypes = {
  particles: {
    description:
      'How many confetti dots fly out, spread evenly around the circle.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '8' } },
  },
  distance: {
    description: 'How far the dots travel, in pixels.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '16' } },
  },
  colors: {
    description:
      'Colors the dots cycle through. The first one also colors the ring.',
    table: {
      type: { summary: 'string[]' },
      defaultValue: {
        summary: 'destructive, warning, primary, success and info',
      },
    },
  },
  ring: {
    description: 'Draws a ring that grows and fades behind the dots.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
  },
  className: {
    description: 'Additional classes for the wrapper.',
    table: { type: { summary: 'string' } },
  },
}

export const rotatingTextArgTypes = {
  words: {
    description:
      'The words or phrases that roll in, in order. Each item can be text or a node, like a phrase with a colored word. The last one stays and is what screen readers hear.',
    table: { type: { summary: 'ReactNode[]' } },
  },
  interval: {
    description:
      'How long each word stays before the next one rolls in, in milliseconds.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '2000' } },
  },
  duration: {
    description:
      'How long one word takes to roll up and out of the line, in milliseconds.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '650' } },
  },
  loop: {
    description:
      'Rolls from the last word back to the first and keeps going. Give people a way to pause looping text with `playing`.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
  },
  playing: {
    description: 'Pauses the roll on the current word when false.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
  },
  fit: {
    description:
      'Sizes the line to the current word and animates the width as words roll. Text around it moves with the width, so in centered text prefer `align="center"` instead.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
  },
  align: {
    description:
      'Where each word sits inside the reserved width. Use `center` in centered text so the line never shifts sideways.',
    table: {
      type: { summary: "'start' | 'center' | 'end'" },
      defaultValue: { summary: "'start'" },
    },
  },
  label: {
    description: 'What screen readers hear instead of the rolling words.',
    table: {
      type: { summary: 'string' },
      defaultValue: { summary: 'the last word' },
    },
  },
  className: {
    description: 'Additional classes for the wrapper.',
    table: { type: { summary: 'string' } },
  },
}
