import { PolarBar } from '@charts/components/polar-bar'
import { ChartCard } from '@charts/components/_core/__stories__/ChartCard'

const goals = [
  { label: 'Calls', value: 82, variant: 'primary' as const },
  { label: 'Demos', value: 64, variant: 'info' as const },
  { label: 'Deals', value: 45, variant: 'success' as const },
]

export function GoalsScene() {
  return (
    <div className="mx-auto max-w-sm">
      <ChartCard title="Weekly goals" value="64%" note="on average">
        <PolarBar
          height={240}
          animate={false}
          orientation="radial"
          data={goals}
          max={100}
          roundCap
          showLegend
          legendPosition="bottom"
          formatValue={value => `${value}%`}
        />
      </ChartCard>
    </div>
  )
}

export function FewRingsPreview() {
  return (
    <div className="w-full">
      <PolarBar
        height={200}
        animate={false}
        orientation="radial"
        data={goals}
        max={100}
        roundCap
      />
    </div>
  )
}

export function ManyRingsPreview() {
  return (
    <div className="w-full">
      <PolarBar
        height={200}
        animate={false}
        orientation="radial"
        palette="categorical"
        max={100}
        roundCap
        data={Array.from({ length: 9 }, (_, i) => ({
          label: `Goal ${i + 1}`,
          value: 30 + ((i * 23) % 65),
        }))}
      />
    </div>
  )
}
