import { MockPage } from '@/components/_core/__stories__/mockSurfaces'

function Bar({
  width = 'w-2/3',
  glow = true,
}: {
  width?: string
  glow?: boolean
}) {
  return (
    <div className="absolute inset-x-0 top-0 h-0.5">
      <div className={`relative h-full bg-ds-primary-bold ${width}`}>
        {glow ? (
          <span className="absolute -top-0.5 right-0 h-1.5 w-16 rounded-full bg-ds-primary-bold opacity-50 blur-sm" />
        ) : null}
      </div>
    </div>
  )
}

export function PageChangeScene() {
  return (
    <MockPage>
      <Bar />
    </MockPage>
  )
}

export function OneBarPreview() {
  return (
    <MockPage className="min-h-40 w-full">
      <Bar />
    </MockPage>
  )
}

export function ManyBarsPreview() {
  return (
    <MockPage className="min-h-40 w-full">
      <Bar />
      <div className="absolute inset-x-0 top-16 h-0.5">
        <div className="h-full w-1/3 bg-ds-primary-bold" />
      </div>
      <div className="absolute inset-x-0 top-28 h-0.5">
        <div className="h-full w-1/2 bg-ds-primary-bold" />
      </div>
    </MockPage>
  )
}
