import { checkClassName } from '../checkClassName'
import { classNameErrors } from '../classNameSchema'

describe('checkClassName', () => {
  it.each([
    'p-4 m-2',
    'hover:bg-ds-primary-bold focus-visible:outline-2',
    'w-[calc(100%-2rem)] grid-cols-[1fr_auto]',
    '[&>svg]:size-4 data-[state=open]:rotate-90',
    "content-['x'] bg-(--chart-ds-categorical-1)",
    '!p-4 p-4! -mt-2 w-1/2 bg-ds-neutral/50',
    'group-hover/item:flex @md:grid *:p-2',
    '  p-4   ',
    '',
  ])('accepts %p', value => {
    expect(checkClassName(value)).toEqual([])
  })

  it.each([
    ['p-4;', '"p-4;" uses ";", which is not allowed in a class name'],
    ['w-50%', '"w-50%" uses "%", which is not allowed in a class name'],
    ['p-4)', '"p-4)" has a ")" without an opening pair'],
    ['p-4,m-2', '"p-4,m-2" uses a comma. Separate classes with spaces'],
    ['w-[10px', '"w-[10px" is missing a closing ]'],
    ['hover:', '"hover:" needs a class after the variant'],
    ['hover::flex', '"hover::flex" has an empty variant'],
    ['w-[]', '"w-[]" has an empty arbitrary value'],
    ['!', '"!" is not a class name'],
  ])('rejects %p', (value, message) => {
    expect(checkClassName(value)).toEqual([message])
  })

  it('reports every broken class through the zod schema', () => {
    expect(classNameErrors('p-4; flex hover:')).toEqual([
      '"p-4;" uses ";", which is not allowed in a class name',
      '"hover:" needs a class after the variant',
    ])
  })
})
