import { Scatter } from '@charts/components/scatter'
import { ChartCard } from '@charts/components/_core/__stories__/ChartCard'

const deals = (seed: number, count: number, size: number) =>
  Array.from({ length: count }, (_, i): [number, number] => [
    Math.round(10 + ((i * 37 + seed * 13) % 80)),
    Math.round(
      size + ((i * 37 + seed * 13) % 80) * 0.6 + ((i * seed * 7) % 20)
    ),
  ])

export function DealsScene() {
  return (
    <ChartCard title="Deal size and sales cycle" value="142 deals">
      <Scatter
        height={260}
        animate={false}
        showLegend
        legendPosition="bottom"
        xAxis={{ name: 'Days to close' }}
        yAxis={{ name: 'Deal size ($k)' }}
        series={[
          { name: 'Inbound', data: deals(1, 24, 10) },
          { name: 'Outbound', data: deals(4, 24, 30), variant: 'info' },
        ]}
      />
    </ChartCard>
  )
}

const points = deals(2, 30, 15)

export function NamedAxesPreview() {
  return (
    <div className="w-full">
      <Scatter
        height={200}
        animate={false}
        xAxis={{ name: 'Days to close' }}
        yAxis={{ name: 'Deal size ($k)' }}
        series={[{ name: 'Deals', data: points }]}
      />
    </div>
  )
}

export function UnnamedAxesPreview() {
  return (
    <div className="w-full">
      <Scatter
        height={200}
        animate={false}
        series={[{ name: 'Deals', data: points }]}
      />
    </div>
  )
}
