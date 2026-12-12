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
