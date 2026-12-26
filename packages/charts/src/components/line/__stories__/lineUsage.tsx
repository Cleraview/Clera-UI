import { Line } from '@charts/components/line'
import {
  ChartCard,
  months,
  wave,
} from '@charts/components/_core/__stories__/ChartCard'

const days = Array.from({ length: 14 }, (_, i) => `Jun ${i + 1}`)

export function TrafficScene() {
  return (
    <ChartCard title="Visitors" value="48.2k" note="+12% from last period">
      <Line
        height={240}
        animate={false}
        categories={days}
        area="gradient"
        showLegend
        legendPosition="bottom"
        series={[
          { name: 'This period', data: wave(14, 3400, 420, 2, 40) },
          {
            name: 'Last period',
            data: wave(14, 3100, 300, 5, 10),
            variant: 'neutral',
            dashed: true,
            area: false,
          },
        ]}
      />
    </ChartCard>
  )
}

const kpis = [
  { title: 'Revenue', value: '$84k', data: wave(12, 60, 8, 1, 2) },
  { title: 'New accounts', value: '1,204', data: wave(12, 40, 6, 3, 1) },
  {
    title: 'Churn',
    value: '2.1%',
    data: wave(12, 30, 5, 2, -1),
    variant: 'destructive' as const,
  },
]

export function KpiSparklineScene() {
  return (
    <div className="grid grid-cols-3 gap-space-md">
      {kpis.map(kpi => (
        <ChartCard key={kpi.title} title={kpi.title} value={kpi.value}>
          <Line
            height={56}
            animate={false}
            sparkline
            categories={months}
            series={[
              {
                name: kpi.title,
                data: kpi.data,
                variant: kpi.variant ?? 'primary',
              },
            ]}
          />
        </ChartCard>
      ))}
    </div>
  )
}

export function FewSeriesPreview() {
  return (
    <div className="w-full">
      <Line
        height={180}
        animate={false}
        categories={months.slice(0, 8)}
        series={[
          { name: 'Web', data: wave(8, 50, 10, 1, 2) },
          {
            name: 'Mobile',
            data: wave(8, 35, 8, 4, 1),
            variant: 'neutral',
          },
        ]}
      />
    </div>
  )
}

export function ManySeriesPreview() {
  return (
    <div className="w-full">
      <Line
        height={180}
        animate={false}
        palette="categorical"
        categories={months.slice(0, 8)}
        series={Array.from({ length: 7 }, (_, i) => ({
          name: `Team ${i + 1}`,
          data: wave(8, 40 + i * 3, 10, i + 1),
        }))}
      />
    </div>
  )
}

export function OrderedAxisPreview() {
  return (
    <div className="w-full">
      <Line
        height={180}
        animate={false}
        categories={months.slice(0, 8)}
        series={[{ name: 'Sign ups', data: wave(8, 40, 8, 2, 3) }]}
        showSymbol
      />
    </div>
  )
}

export function UnorderedAxisPreview() {
  return (
    <div className="w-full">
      <Line
        height={180}
        animate={false}
        categories={['Chrome', 'Safari', 'Firefox', 'Edge', 'Other']}
        series={[{ name: 'Sessions', data: [62, 21, 8, 6, 3] }]}
        showSymbol
      />
    </div>
  )
}
