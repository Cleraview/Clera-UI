import React from 'react'
import { isSameArgs } from '@/blocks/playground/_utils/isSameArgs'

describe('blocks/playground/_utils/isSameArgs', () => {
  it('compares plain args by value', () => {
    expect(
      isSameArgs({ title: 'Hi', count: 1 }, { title: 'Hi', count: 1 })
    ).toBe(true)
    expect(isSameArgs({ title: 'Hi' }, { title: 'Bye' })).toBe(false)
  })

  it('compares React elements without their owner', () => {
    expect(
      isSameArgs(
        { icon: React.createElement('svg', { width: 16 }) },
        { icon: React.createElement('svg', { width: 16 }) }
      )
    ).toBe(true)
  })

  it('treats functions with the same name as the same', () => {
    const onClose = () => undefined
    expect(isSameArgs({ onClose }, { onClose })).toBe(true)
  })

  it('treats args that cannot be serialized as different', () => {
    const circular: Record<string, unknown> = {}
    circular.self = circular
    expect(isSameArgs({ value: circular }, { value: circular })).toBe(false)
  })
})
