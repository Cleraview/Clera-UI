import { measureProgress } from '../measureProgress'
import { readingShift } from '../readingShift'

const HEIGHT = 300

const visitedSections = (targets: number[], maxScroll: number) => {
  const visited: number[] = []
  for (let scrollTop = 0; scrollTop <= maxScroll; scrollTop += 1) {
    const distances = targets.map(target => target - scrollTop)
    const shift = readingShift(distances[distances.length - 1], {
      top: 0,
      height: HEIGHT,
      scrollTop,
      maxScroll,
      isAtEnd: scrollTop > 0 && scrollTop >= maxScroll - 2,
    })
    const { index } = measureProgress(
      distances.map(distance => distance - shift),
      scrollTop > 0 && scrollTop >= maxScroll - 2
    )
    if (visited[visited.length - 1] !== index) visited.push(index)
  }
  return visited
}

const portAt = (scrollTop: number, maxScroll = 1000) => ({
  top: 0,
  height: HEIGHT,
  scrollTop,
  maxScroll,
  isAtEnd: false,
})

describe('readingShift', () => {
  it('stays at zero when every section can reach the top', () => {
    expect(readingShift(100, portAt(900))).toBe(0)
  })

  it('stays at zero until the last screenful', () => {
    expect(readingShift(500, portAt(700))).toBe(0)
  })

  it('covers what is out of reach at the end', () => {
    expect(readingShift(200, portAt(1000))).toBe(200)
  })

  it('stays at zero when nothing scrolls', () => {
    expect(readingShift(200, portAt(0, 0))).toBe(0)
  })

  it.each([
    ['a panel shorter than one screenful', [20, 128, 215, 290, 360], 178],
    ['a long page with short last sections', [0, 600, 1100, 1160, 1220], 1000],
    ['several sections out of reach', [0, 900, 1010, 1080, 1150, 1220], 1000],
  ])('visits every section in %s', (_name, targets, maxScroll) => {
    expect(visitedSections(targets, maxScroll)).toEqual(
      targets.map((_target, index) => index)
    )
  })
})
