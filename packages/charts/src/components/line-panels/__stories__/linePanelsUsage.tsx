import { LinePanels } from '@charts/components/line-panels'
import { Line } from '@charts/components/line'
import { ChartCard, wave } from '@charts/components/_core/__stories__/ChartCard'

const hours = Array.from(
  { length: 24 },
  (_, i) => `${String(i).padStart(2, '0')}:00`
)
const cpu = wave(24, 45, 12, 1)
const requests = wave(24, 1800, 500, 3, 20)

export function ServerHealthScene() {
  return (
    <ChartCard title="Server health" value="api-01" note="last 24 hours">
      <LinePanels
        height={300}
        animate={false}
        categories={hours}
        area
        curve="smooth"
        panels={[
          {
            label: 'CPU %',
            min: 0,
            max: 100,
            series: [{ name: 'CPU', data: cpu, variant: 'warning' }],
          },
          {
            label: 'Requests',
            min: 0,
            series: [{ name: 'Requests', data: requests, variant: 'info' }],
          },
        ]}
      />
    </ChartCard>
  )
}

export function StackedPanelsPreview() {
  return (
    <div className="w-full">
      <LinePanels
        height={200}
        animate={false}
        categories={hours}
        panels={[
          {
            label: 'CPU %',
            series: [{ name: 'CPU', data: cpu, variant: 'warning' }],
          },
          {
            label: 'Requests',
            series: [{ name: 'Requests', data: requests, variant: 'info' }],
          },
        ]}
      />
    </div>
  )
}

export function SqueezedLinePreview() {
  return (
    <div className="w-full">
      <Line
        height={200}
        animate={false}
        categories={hours}
        series={[
          { name: 'CPU', data: cpu, variant: 'warning' },
          { name: 'Requests', data: requests, variant: 'info' },
        ]}
      />
    </div>
  )
}
