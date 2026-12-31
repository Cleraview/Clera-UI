import {
  Pagination,
  PaginationInfo,
  PaginationPages,
  PaginationProvider,
} from '@/components/navigation/pagination'

const rows = ['INV-1042', 'INV-1041', 'INV-1040', 'INV-1039', 'INV-1038']

export function TableFooterScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-sm">
      <ul className="flex flex-col divide-y divide-ds-default rounded-md border border-ds-default text-ds-body-md text-ds-default">
        {rows.map(row => (
          <li
            key={row}
            className="flex justify-between px-space-md py-space-sm"
          >
            {row}
            <span className="text-ds-subtle">$1,240.00</span>
          </li>
        ))}
      </ul>
      <PaginationProvider totalCount={120} pageSize={5} size="sm">
        <div className="flex items-center justify-between">
          <PaginationInfo />
          <PaginationPages navigation="icon" />
        </div>
      </PaginationProvider>
    </div>
  )
}

export function CompactRangePreview() {
  return (
    <Pagination
      defaultPage={12}
      totalCount={500}
      siblingCount={1}
      navigation="icon"
      size="sm"
    />
  )
}

export function EveryPagePreview() {
  return (
    <div className="flex flex-wrap justify-center gap-space-xs text-ds-body-sm text-ds-default">
      {Array.from({ length: 24 }, (_, index) => (
        <span
          key={index}
          className={`rounded-sm px-1.5 py-0.5 ${index === 11 ? 'bg-ds-primary-bold text-ds-inverse' : ''}`}
        >
          {index + 1}
        </span>
      ))}
    </div>
  )
}

export function ShowTotalPreview() {
  return (
    <PaginationProvider
      totalCount={120}
      defaultPage={5}
      siblingCount={0}
      size="sm"
    >
      <div className="flex w-full items-center justify-between gap-space-sm">
        <PaginationInfo />
        <PaginationPages navigation="icon" />
      </div>
    </PaginationProvider>
  )
}

export function NoContextPreview() {
  return (
    <PaginationProvider
      totalCount={120}
      defaultPage={5}
      siblingCount={0}
      size="sm"
    >
      <div className="flex w-full justify-end">
        <PaginationPages navigation="icon" />
      </div>
    </PaginationProvider>
  )
}
