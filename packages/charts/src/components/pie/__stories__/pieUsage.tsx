import { Pie } from '@charts/components/pie'
import { ChartCard } from '@charts/components/_core/__stories__/ChartCard'

const plans = [
  { label: 'Team', value: 540 },
  { label: 'Business', value: 310 },
  { label: 'Starter', value: 220 },
  { label: 'Enterprise', value: 90 },
]

const storage = [
  { label: 'Photos', value: 48, variant: 'primary' as const },
  { label: 'Documents', value: 22, variant: 'info' as const },
  { label: 'Free', value: 30, variant: 'neutral' as const },
]

export function PlanMixScene() {
  return (
    <ChartCard title="Customers by plan" value="1,160" note="active accounts">
      <Pie
        height={240}
        animate={false}
        data={plans}
        palette="categorical"
        innerRadius="55%"
        showLegend
        legendPosition="right"
      />
    </ChartCard>
  )
}

export function StorageScene() {
  return (
    <div className="mx-auto max-w-sm">
      <ChartCard title="Storage" value="70 GB" note="of 100 GB used">
        <Pie
          height={180}
          animate={false}
          data={storage}
          innerRadius="65%"
          showLegend
          legendPosition="bottom"
        />
      </ChartCard>
    </div>
  )
}

export function FewSlicesPreview() {
  return (
    <div className="w-full">
      <Pie
        height={180}
        animate={false}
        data={plans}
        palette="categorical"
        innerRadius="50%"
      />
    </div>
  )
}

export function ManySlicesPreview() {
  return (
    <div className="w-full">
      <Pie
        height={180}
        animate={false}
        palette="categorical"
        innerRadius="50%"
        data={[
          'Germany',
          'France',
          'Spain',
          'Italy',
          'Poland',
          'Sweden',
          'Norway',
          'Austria',
          'Belgium',
          'Ireland',
          'Portugal',
        ].map((label, i) => ({ label, value: 30 - i * 2 }))}
      />
    </div>
  )
}

export function PartsOfWholePreview() {
  return (
    <div className="w-full">
      <Pie height={180} animate={false} data={storage} innerRadius="60%" />
    </div>
  )
}

export function NotAWholePreview() {
  return (
    <div className="w-full">
      <Pie
        height={180}
        animate={false}
        palette="categorical"
        data={['Jan', 'Feb', 'Mar', 'Apr', 'May'].map((label, i) => ({
          label,
          value: [42, 48, 51, 47, 55][i],
        }))}
      />
    </div>
  )
}
