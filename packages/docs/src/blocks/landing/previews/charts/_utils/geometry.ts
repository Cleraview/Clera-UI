export const polar = (cx: number, cy: number, radius: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180
  return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)]
}

export const wedge = (
  radius: number,
  start: number,
  end: number,
  inner = 0
) => {
  const [x1, y1] = polar(100, 55, radius, start)
  const [x2, y2] = polar(100, 55, radius, end)
  const [x3, y3] = polar(100, 55, inner, end)
  const [x4, y4] = polar(100, 55, inner, start)
  const large = end - start > 180 ? 1 : 0
  return `M${x4} ${y4} L${x1} ${y1} A${radius} ${radius} 0 ${large} 1 ${x2} ${y2} L${x3} ${y3} A${inner} ${inner} 0 ${large} 0 ${x4} ${y4} Z`
}

export const radarPoints = (values: number[]) =>
  values
    .map((value, index) =>
      polar(100, 57, value, (360 / values.length) * index).join(',')
    )
    .join(' ')
