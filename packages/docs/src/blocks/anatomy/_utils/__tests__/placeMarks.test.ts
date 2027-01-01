import { placeMarks } from '@/blocks/anatomy/_utils'

describe('placeMarks', () => {
  it('sorts marks from left to right', () => {
    const marks = placeMarks([
      { slot: 'clear', left: 300 },
      { slot: 'count', left: 20 },
    ])
    expect(marks.map(mark => mark.slot)).toEqual(['count', 'clear'])
  })

  it('moves a mark down when its name would touch the one before', () => {
    const marks = placeMarks([
      { slot: 'count', left: 100 },
      { slot: 'selectAll', left: 140 },
      { slot: 'clear', left: 300 },
    ])
    expect(marks.map(mark => mark.row)).toEqual([0, 1, 0])
  })
})
