import { Combo } from '@charts/components/combo'
import {
  ChartCard,
  months,
} from '@charts/components/_core/__stories__/ChartCard'

const revenue = [42, 48, 51, 47, 55, 62, 66, 64, 70, 74]
const margin = [18, 20, 22, 19, 24, 26, 27, 25, 29, 31]
const categories = months.slice(0, 10)

export function RevenueMarginScene() {
  return (
    <ChartCard title="Revenue and margin" value="$579k" note="year to date">
      <Combo
        height={260}
        animate={false}
        categories={categories}
        showLegend
        legendPosition="bottom"
        yAxes={[
          { id: 'revenue', name: 'Revenue ($k)' },
          {
            id: 'margin',
            name: 'Margin',
            side: 'right',
            format: value => `${value}%`,
          },
        ]}
        series={[
          { name: 'Revenue', type: 'bar', data: revenue, yAxis: 'revenue' },
          {
            name: 'Margin',
            type: 'line',
            data: margin,
            yAxis: 'margin',
            variant: 'warning',
            smooth: true,
          },
        ]}
      />
    </ChartCard>
  )
}

export function SeparateAxesPreview() {
  return (
    <div className="w-full">
      <Combo
        height={200}
        animate={false}
        categories={categories.slice(0, 6)}
        yAxes={[
          { id: 'revenue', name: 'Revenue ($k)' },
          {
            id: 'margin',
            name: 'Margin',
            side: 'right',
            format: value => `${value}%`,
          },
        ]}
        series={[
          {
            name: 'Revenue',
            type: 'bar',
            data: revenue.slice(0, 6),
            yAxis: 'revenue',
          },
          {
            name: 'Margin',
            type: 'line',
            data: margin.slice(0, 6),
            yAxis: 'margin',
            variant: 'warning',
          },
        ]}
      />
    </div>
  )
}

export function SharedAxisPreview() {
  return (
    <div className="w-full">
      <Combo
        height={200}
        animate={false}
        categories={categories.slice(0, 6)}
        series={[
          {
            name: 'Revenue',
            type: 'bar',
            data: revenue.slice(0, 6).map(value => value * 1000),
          },
          {
            name: 'Margin',
            type: 'line',
            data: margin.slice(0, 6),
            variant: 'warning',
          },
        ]}
      />
    </div>
  )
}
