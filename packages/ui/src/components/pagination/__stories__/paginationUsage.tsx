import { Pagination } from '@/components/pagination'

const rows = ['INV-1042', 'INV-1041', 'INV-1040', 'INV-1039', 'INV-1038']

export function TableFooterScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-sm">
      <ul className="flex flex-col divide-y divide-ds-default rounded-md border border-ds-default text-body-md text-ds-default">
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
      <div className="flex items-center justify-between">
        <span className="text-body-sm text-ds-subtle">
          Showing 1 to 5 of 120
        </span>
        <Pagination currentPage={1} totalCount={120} pageSize={5} />
      </div>
    </div>
  )
}

export function CompactRangePreview() {
  return (
    <Pagination
      currentPage={12}
      totalCount={500}
      pageSize={10}
      siblingCount={1}
    />
  )
}

export function EveryPagePreview() {
  return (
    <div className="flex flex-wrap justify-center gap-space-xs text-body-sm text-ds-default">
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
    <div className="flex w-full items-center justify-between gap-space-sm">
      <span className="text-body-sm text-ds-subtle">41 to 50 of 120</span>
      <Pagination
        currentPage={5}
        totalCount={120}
        pageSize={10}
        siblingCount={0}
      />
    </div>
  )
}

export function NoContextPreview() {
  return (
    <div className="flex w-full justify-end">
      <Pagination
        currentPage={5}
        totalCount={120}
        pageSize={10}
        siblingCount={0}
      />
    </div>
  )
}
