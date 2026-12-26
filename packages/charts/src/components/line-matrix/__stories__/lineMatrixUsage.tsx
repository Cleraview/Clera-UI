import { LineMatrix } from '@charts/components/line-matrix'
import { ChartCard, wave } from '@charts/components/_core/__stories__/ChartCard'

const regions = ['North', 'South', 'East']
const metrics = ['Visitors', 'Sign ups', 'Revenue']

const cells = (rows: string[], columns: string[]) =>
  rows.flatMap((row, r) =>
    columns.map((col, c) => ({
      row,
      col,
      data: wave(16, 60, 10, r * 3 + c + 1, (c - r) * 1.5),
    }))
  )

export function RegionMetricsScene() {
  return (
    <ChartCard title="Regions by metric, last 16 weeks">
      <LineMatrix
        height={300}
        animate={false}
        columns={metrics}
        rows={regions}
        cells={cells(regions, metrics)}
        cornerLabel="Region / Metric"
        colorByTrend
        area
      />
    </ChartCard>
  )
}

export function SmallGridPreview() {
  return (
    <div className="w-full">
      <LineMatrix
        height={200}
        animate={false}
        columns={metrics.slice(0, 2)}
        rows={regions}
        cells={cells(regions, metrics.slice(0, 2))}
        colorByTrend
      />
    </div>
  )
}

export function HugeGridPreview() {
  const rows = ['N', 'S', 'E', 'W', 'C', 'NE', 'SW']
  const columns = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
  return (
    <div className="w-full">
      <LineMatrix
        height={200}
        animate={false}
        columns={columns}
        rows={rows}
        cells={cells(rows, columns)}
        colorByTrend
      />
    </div>
  )
}
