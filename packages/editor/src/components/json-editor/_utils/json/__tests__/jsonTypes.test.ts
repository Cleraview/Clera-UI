import { createElement } from 'react'
import {
  JSON_TYPES,
  JSON_TYPE_LABELS,
  blankOfType,
  convertToType,
  describeType,
  describeTypes,
  isJsonType,
  jsonTypeOf,
} from '../jsonTypes'

describe('isJsonType', () => {
  it('accepts every editable JSON type', () => {
    JSON_TYPES.forEach(type => expect(isJsonType(type)).toBe(true))
  })

  it('rejects types that cannot be edited as JSON', () => {
    expect(isJsonType('null')).toBe(false)
    expect(isJsonType('jsx')).toBe(false)
    expect(isJsonType('date')).toBe(false)
  })
})

describe('jsonTypeOf', () => {
  it('names plain JSON values', () => {
    expect(jsonTypeOf('p-2')).toBe('string')
    expect(jsonTypeOf(4)).toBe('number')
    expect(jsonTypeOf(true)).toBe('boolean')
    expect(jsonTypeOf([1, 2])).toBe('array')
    expect(jsonTypeOf({ header: 'p-2' })).toBe('object')
  })

  it('names values that are not JSON', () => {
    expect(jsonTypeOf(null)).toBe('null')
    expect(jsonTypeOf(createElement('span'))).toBe('jsx')
    expect(jsonTypeOf(() => undefined)).toBe('function')
  })

  it('treats other objects like dates as objects', () => {
    expect(jsonTypeOf(new Date(0))).toBe('object')
  })

  it('has a label for every type it can return', () => {
    expect(JSON_TYPE_LABELS.jsx).toBe('JSX')
    expect(JSON_TYPE_LABELS.empty).toBe('Empty')
  })
})

describe('blankOfType', () => {
  it('returns an empty value of each type', () => {
    expect(blankOfType('string')).toBe('')
    expect(blankOfType('number')).toBe(0)
    expect(blankOfType('boolean')).toBe(false)
    expect(blankOfType('array')).toEqual([])
    expect(blankOfType('object')).toEqual({})
  })
})

describe('convertToType', () => {
  it('keeps values that already have the type', () => {
    const list = [1, 2]
    expect(convertToType(list, 'array')).toBe(list)
    expect(convertToType('p-2', 'string')).toBe('p-2')
  })

  it('turns numbers and booleans into strings', () => {
    expect(convertToType(12, 'string')).toBe('12')
    expect(convertToType(false, 'string')).toBe('false')
  })

  it('reads numbers from numeric strings only', () => {
    expect(convertToType('42', 'number')).toBe(42)
    expect(convertToType(' 1.5 ', 'number')).toBe(1.5)
    expect(convertToType('wide', 'number')).toBe(0)
    expect(convertToType('   ', 'number')).toBe(0)
    expect(convertToType(true, 'number')).toBe(0)
  })

  it('reads true only from the text true', () => {
    expect(convertToType('true', 'boolean')).toBe(true)
    expect(convertToType('yes', 'boolean')).toBe(false)
    expect(convertToType(1, 'boolean')).toBe(false)
  })

  it('starts from a blank value when nothing can be kept', () => {
    expect(convertToType({ header: 'p-2' }, 'string')).toBe('')
    expect(convertToType('p-2', 'array')).toEqual([])
    expect(convertToType([1], 'object')).toEqual({})
  })
})

describe('describeType', () => {
  it('uses the right article for each type', () => {
    expect(describeType('string')).toBe('a string')
    expect(describeType('array')).toBe('an array')
    expect(describeType('object')).toBe('an object')
    expect(describeType('empty')).toBe('nothing')
    expect(describeType('null')).toBe('null')
    expect(describeType('jsx')).toBe('JSX')
    expect(describeType('function')).toBe('a function')
  })
})

describe('describeTypes', () => {
  it('lists the allowed types in a sentence', () => {
    expect(describeTypes([])).toBe('')
    expect(describeTypes(['string'])).toBe('a string')
    expect(describeTypes(['string', 'number'])).toBe('a string or a number')
    expect(describeTypes(['string', 'number', 'array'])).toBe(
      'a string, a number or an array'
    )
  })
})
