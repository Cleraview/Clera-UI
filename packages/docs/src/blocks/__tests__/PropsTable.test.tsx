import React from 'react'
import { render, screen } from '@testing-library/react'
import { PropsTable } from '../PropsTable'

jest.mock('@storybook/addon-docs/blocks', () => ({
  useOf: jest.fn(() => {
    throw new Error('No CSF file attached')
  }),
}))

describe('PropsTable', () => {
  it('renders given argTypes without a CSF file', () => {
    render(
      <PropsTable
        argTypes={{
          query: {
            description: 'Any CSS media query.',
            table: {
              type: { summary: 'string' },
              defaultValue: { summary: 'false' },
            },
          },
        }}
      />
    )
    expect(screen.getByText('query')).toBeInTheDocument()
    expect(screen.getByText('Any CSS media query.')).toBeInTheDocument()
    expect(screen.getByText('string')).toBeInTheDocument()
    expect(screen.getByText('false')).toBeInTheDocument()
  })

  it('skips rows that are disabled', () => {
    render(
      <PropsTable
        argTypes={{
          shown: { description: 'Shown' },
          hidden: { description: 'Hidden', table: { disable: true } },
        }}
      />
    )
    expect(screen.getByText('shown')).toBeInTheDocument()
    expect(screen.queryByText('hidden')).not.toBeInTheDocument()
  })
})
