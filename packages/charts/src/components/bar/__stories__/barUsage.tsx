import { Bar } from '@charts/components/bar'
import { ChartCard } from '@charts/components/_core/__stories__/ChartCard'

const regions = [
  { label: 'North', value: 48 },
  { label: 'South', value: 36 },
  { label: 'East', value: 62, variant: 'primary' as const },
  { label: 'West', value: 41 },
  { label: 'Central', value: 29 },
]

const pages = [
  { label: 'Pricing', value: 8420 },
  { label: 'Getting started guide', value: 6310 },
  { label: 'Integrations overview', value: 4980 },
  { label: 'Changelog', value: 3120 },
  { label: 'Security and compliance', value: 2460 },
]

const formatK = (value: number) => `${(value / 1000).toFixed(1)}k`

export function RevenueByRegionScene() {
  return (
    <ChartCard title="Revenue by region" value="$216k" note="this quarter">
      <Bar
        height={220}
        animate={false}
        direction="vertical"
        data={regions.map(region => ({
          ...region,
          variant: region.variant ?? 'neutral',
        }))}
        showValues
        formatValue={value => `$${value}k`}
      />
    </ChartCard>
  )
}

export function TopPagesScene() {
  return (
    <ChartCard title="Top pages" value="25.3k" note="views this week">
      <Bar
        height={240}
        animate={false}
        direction="horizontal"
        sort="desc"
        data={pages}
        showValues
        formatValue={formatK}
      />
    </ChartCard>
  )
}

const quarters = [
  { label: 'Q1', value: 92 },
  { label: 'Q2', value: 96 },
  { label: 'Q3', value: 94 },
  { label: 'Q4', value: 98 },
]

export function ZeroBaselinePreview() {
  return (
    <div className="w-full">
      <Bar
        height={180}
        animate={false}
        direction="vertical"
        data={quarters}
        showValueAxis
      />
    </div>
  )
}

export function CroppedBaselinePreview() {
  return (
    <div className="w-full">
      <Bar
        height={180}
        animate={false}
        direction="vertical"
        data={quarters}
        showValueAxis
        min={90}
      />
    </div>
  )
}

export function HorizontalLabelsPreview() {
  return (
    <div className="w-full">
      <Bar
        height={200}
        animate={false}
        direction="horizontal"
        sort="desc"
        data={pages.slice(0, 4)}
      />
    </div>
  )
}

export function RotatedLabelsPreview() {
  return (
    <div className="w-full">
      <Bar
        height={200}
        animate={false}
        direction="vertical"
        data={pages.slice(0, 4)}
        axisLabelRotate={40}
      />
    </div>
  )
}

export function HighlightOnePreview() {
  return (
    <div className="w-full">
      <Bar
        height={180}
        animate={false}
        direction="vertical"
        data={regions.map(region => ({
          ...region,
          variant: region.variant ?? 'neutral',
        }))}
      />
    </div>
  )
}

export function RainbowPreview() {
  return (
    <div className="w-full">
      <Bar
        height={180}
        animate={false}
        direction="vertical"
        data={regions}
        palette="categorical"
      />
    </div>
  )
}
