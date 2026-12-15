import { Skeleton } from '@/components/skeleton'

export function FeedLoadingScene() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-space-lg">
      {[0, 1].map(item => (
        <div key={item} className="flex gap-space-sm">
          <Skeleton rounded="full" className="size-10 shrink-0" />
          <div className="flex flex-1 flex-col gap-space-xs">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function MatchingShapePreview() {
  return (
    <div className="flex w-full gap-space-sm">
      <Skeleton rounded="full" className="size-10 shrink-0" />
      <div className="flex flex-1 flex-col gap-space-xs">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-3 w-full" />
      </div>
    </div>
  )
}

export function GenericBlockPreview() {
  return <Skeleton className="h-28 w-full" />
}
