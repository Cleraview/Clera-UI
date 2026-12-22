import { MultiXLine } from '@charts/components/multi-x-line'
import {
  ChartCard,
  months,
  wave,
} from '@charts/components/_core/__stories__/ChartCard'

const label = (year: number) => months.map(month => `${month} ${year}`)

const thisYear = wave(12, 52, 10, 2, 2)
const lastYear = wave(12, 46, 9, 4, 1)

export function YearOverYearScene() {
  return (
    <ChartCard title="Orders" value="7,240" note="this year">
      <MultiXLine
        height={280}
        animate={false}
        curve="smooth"
        showLegend
        yAxis={{ name: 'Orders' }}
        xAxes={[
          {
            name: '2026',
            categories: label(2026),
            series: [{ name: 'Orders 2026', data: thisYear }],
          },
          {
            name: '2025',
            categories: label(2025),
            series: [
              { name: 'Orders 2025', data: lastYear, variant: 'neutral' },
            ],
          },
        ]}
      />
    </ChartCard>
  )
}

export function MatchingPeriodsPreview() {
  return (
    <div className="w-full">
      <MultiXLine
        height={200}
        animate={false}
        xAxes={[
          {
            categories: label(2026),
            series: [{ name: '2026', data: thisYear }],
          },
          {
            categories: label(2025),
            series: [{ name: '2025', data: lastYear, variant: 'neutral' }],
          },
        ]}
      />
    </div>
  )
}

export function MismatchedPeriodsPreview() {
  return (
    <div className="w-full">
      <MultiXLine
        height={200}
        animate={false}
        xAxes={[
          {
            categories: label(2026),
            series: [{ name: 'Months', data: thisYear }],
          },
          {
            categories: Array.from({ length: 6 }, (_, i) => `Week ${i + 1}`),
            series: [
              {
                name: 'Weeks',
                data: wave(6, 12, 3, 4),
                variant: 'neutral',
              },
            ],
          },
        ]}
      />
    </div>
  )
}
