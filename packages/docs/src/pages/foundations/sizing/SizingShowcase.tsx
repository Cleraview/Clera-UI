import { useState } from 'react'
import { Avatar } from '@ui/components/avatar'
import { Badge } from '@ui/components/badge'
import { Button } from '@ui/components/button'
import { Input, Select } from '@ui/components/form'
import { Pagination } from '@ui/components/navigation/pagination'
import { type ControlSize, controlSizes } from '@ui/components/_core/sizes'

const SIZES: ControlSize[] = ['xs', 'sm', 'md', 'lg', 'xl']
const FIELD_SIZES = ['sm', 'md', 'lg'] as const

const HEIGHTS: Record<ControlSize, { control: string; compact: string }> = {
  xs: { control: '24px', compact: '16px' },
  sm: { control: '28px', compact: '20px' },
  md: { control: '32px', compact: '24px' },
  lg: { control: '40px', compact: '28px' },
  xl: { control: '48px', compact: '32px' },
}

const options = [
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
]

const isFieldSize = (size: ControlSize): size is (typeof FIELD_SIZES)[number] =>
  (FIELD_SIZES as readonly string[]).includes(size)

export const SizeScaleTable = () => (
  <table className="sb-unstyled w-full border-collapse text-body-md">
    <thead>
      <tr className="border-b border-ds-default text-left text-label-sm text-ds-subtle">
        {[
          'Size',
          'Height',
          'Text and line height',
          'Padding y',
          'Padding x',
          'Icon',
          'Compact height',
        ].map(head => (
          <th key={head} className="py-space-xs pr-space-md font-semibold">
            {head}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {SIZES.map(size => (
        <tr key={size} className="border-b border-ds-default">
          <td className="py-space-xs pr-space-md font-semibold text-ds-default">
            {size}
          </td>
          <td className="py-space-xs pr-space-md text-ds-subtle">
            {HEIGHTS[size].control}
          </td>
          <td className="py-space-xs pr-space-md font-mono text-ds-subtle">
            {controlSizes[size].text}
          </td>
          <td className="py-space-xs pr-space-md font-mono text-ds-subtle">
            {controlSizes[size].py}
          </td>
          <td className="py-space-xs pr-space-md font-mono text-ds-subtle">
            {controlSizes[size].px}
          </td>
          <td className="py-space-xs pr-space-md font-mono text-ds-subtle">
            {controlSizes[size].icon}
          </td>
          <td className="py-space-xs pr-space-md text-ds-subtle">
            {HEIGHTS[size].compact}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)

const SizeRow = ({ size }: { size: ControlSize }) => {
  const [page, setPage] = useState(2)
  const [value, setValue] = useState('weekly')

  return (
    <div className="flex flex-wrap items-center gap-space-sm border-b border-ds-default py-space-md last:border-b-0">
      <span className="w-8 shrink-0 text-label-sm font-semibold text-ds-subtle">
        {size}
      </span>
      <Avatar name="Sam Lee" size={size} />
      {isFieldSize(size) && (
        <>
          <Input label="Search" inputSize={size} />
          <Select
            label="Repeat"
            inputSize={size}
            options={options}
            value={value}
            onChange={setValue}
          />
        </>
      )}
      <Button size={size}>Save</Button>
      <Button size={size} variant="outlinePrimary">
        Cancel
      </Button>
      <Pagination
        size={size}
        currentPage={page}
        totalCount={30}
        pageSize={10}
        onPageChange={setPage}
        className="mx-0 w-auto"
      />
      <Badge size={size}>New</Badge>
    </div>
  )
}

export const SizingShowcase = () => (
  <div className="sb-unstyled flex flex-col rounded-lg border border-ds-default px-space-md">
    {SIZES.map(size => (
      <SizeRow key={size} size={size} />
    ))}
  </div>
)
