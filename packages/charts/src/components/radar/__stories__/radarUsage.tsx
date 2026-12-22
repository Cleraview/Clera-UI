import { Radar } from '@charts/components/radar'
import { ChartCard } from '@charts/components/_core/__stories__/ChartCard'

const indicators = [
  { name: 'Speed', max: 100 },
  { name: 'Storage', max: 100 },
  { name: 'Support', max: 100 },
  { name: 'Security', max: 100 },
  { name: 'Integrations', max: 100 },
]

export function PlanComparisonScene() {
  return (
    <div className="mx-auto max-w-lg">
      <ChartCard title="Plan comparison">
        <Radar
          height={260}
          animate={false}
          indicators={indicators}
          showLegend
          legendPosition="bottom"
          series={[
            { name: 'Team', data: [70, 50, 60, 65, 55] },
            { name: 'Business', data: [85, 80, 90, 88, 80], variant: 'info' },
          ]}
        />
      </ChartCard>
    </div>
  )
}

export function TwoSeriesPreview() {
  return (
    <div className="w-full">
      <Radar
        height={200}
        animate={false}
        indicators={indicators}
        series={[
          { name: 'Team', data: [70, 50, 60, 65, 55] },
          { name: 'Business', data: [85, 80, 90, 88, 80], variant: 'info' },
        ]}
      />
    </div>
  )
}

export function ManySeriesPreview() {
  return (
    <div className="w-full">
      <Radar
        height={200}
        animate={false}
        palette="categorical"
        indicators={indicators}
        series={Array.from({ length: 6 }, (_, i) => ({
          name: `Plan ${i + 1}`,
          data: indicators.map((_, j) => 40 + ((i * 17 + j * 23) % 55)),
        }))}
      />
    </div>
  )
}
