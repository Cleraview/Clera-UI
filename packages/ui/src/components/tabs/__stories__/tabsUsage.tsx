'use client'

import { useState } from 'react'
import { Tabs } from '@/components/tabs'

const members = [
  { name: 'Mia Chen', role: 'Admin' },
  { name: 'Ken Ito', role: 'Editor' },
  { name: 'Ana Ruiz', role: 'Viewer' },
]

export function SettingsSectionsScene() {
  return (
    <div className="mx-auto w-full max-w-md rounded-md border border-ds-default p-space-md">
      <Tabs defaultValue="members">
        <Tabs.List aria-label="Workspace settings">
          <Tabs.Tab value="general">General</Tabs.Tab>
          <Tabs.Tab value="members">Members</Tabs.Tab>
          <Tabs.Tab value="billing">Billing</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="general" className="text-ds-body-md text-ds-default">
          Rename the workspace or change its URL.
        </Tabs.Panel>
        <Tabs.Panel value="members">
          <ul className="flex flex-col divide-y divide-ds-default">
            {members.map(member => (
              <li
                key={member.name}
                className="flex items-center justify-between py-space-xs text-ds-body-md"
              >
                <span className="text-ds-default">{member.name}</span>
                <span className="text-ds-subtle">{member.role}</span>
              </li>
            ))}
          </ul>
        </Tabs.Panel>
        <Tabs.Panel value="billing" className="text-ds-body-md text-ds-default">
          You are on the Team plan and the next invoice is on March 1.
        </Tabs.Panel>
      </Tabs>
    </div>
  )
}

const ranges = { day: '6 meetings', week: '23 meetings', month: '91 meetings' }

export function RangeSwitchScene() {
  const [range, setRange] = useState<keyof typeof ranges>('week')
  return (
    <div className="mx-auto flex w-full max-w-md items-center justify-between gap-space-md rounded-md border border-ds-default p-space-md">
      <span className="text-ds-label-md text-ds-default">{ranges[range]}</span>
      <Tabs.List
        aria-label="Date range"
        variant="segmented"
        size="sm"
        value={range}
        onValueChange={value => setRange(value as keyof typeof ranges)}
      >
        <Tabs.Tab value="day">Day</Tabs.Tab>
        <Tabs.Tab value="week">Week</Tabs.Tab>
        <Tabs.Tab value="month">Month</Tabs.Tab>
      </Tabs.List>
    </div>
  )
}

export function SiblingViewsPreview() {
  return (
    <Tabs.List aria-label="Invoices" defaultValue="open">
      <Tabs.Tab value="open">Open</Tabs.Tab>
      <Tabs.Tab value="paid">Paid</Tabs.Tab>
      <Tabs.Tab value="overdue">Overdue</Tabs.Tab>
    </Tabs.List>
  )
}

export function StepsAsTabsPreview() {
  return (
    <Tabs.List aria-label="Checkout" defaultValue="details">
      <Tabs.Tab value="details">1. Details</Tabs.Tab>
      <Tabs.Tab value="payment">2. Payment</Tabs.Tab>
      <Tabs.Tab value="confirm">3. Confirm</Tabs.Tab>
    </Tabs.List>
  )
}
