import Link from 'next/link'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Badge } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { Reveal } from '~/components/home/reveal/Reveal'
import { ComingSoonBadge } from '~/components/layout/ComingSoonBadge'
import { docHref } from '~/content/links'
import { CursorArea } from './CursorArea'
import { RotatingDemo } from './RotatingDemo'
import { DOT_GRID } from '~/utils/styles/patterns'

type Status = 'Added' | 'Improved'

interface Update {
  date: string
  dateTime: string
  status: Status
  title: string
  body: string
  href: string
}

const FEATURED: Omit<Update, 'status' | 'href'> & { href?: string } = {
  date: 'Dec 23, 2026',
  dateTime: '2026-12-23',
  title: 'RotatingText and two scroll hooks',
  body: 'Swap the last word of a headline with a measured, motion safe transition. useInView and useScrollProgress drive reveals and progress bars without a scroll library.',
}

const UPDATES: Update[] = [
  {
    date: 'Dec 22',
    dateTime: '2026-12-22',
    status: 'Added',
    title: 'Navigation menu with a mega layout',
    body: 'Data and compound APIs, rich mega panels and a mobile drawer, all reachable by keyboard.',
    href: docHref('Components/Navigation/Menu'),
  },
  {
    date: 'Dec 22',
    dateTime: '2026-12-22',
    status: 'Added',
    title: 'useCopyToClipboard',
    body: 'One hook behind every copy button, with a shared live region so screen readers hear the result.',
    href: docHref('Hooks/Clipboard/useCopyToClipboard'),
  },
  {
    date: 'Dec 21',
    dateTime: '2026-12-21',
    status: 'Improved',
    title: 'WCAG 2.2 AA across every story',
    body: 'Switch, CheckboxGroup, BrandLogo and every chart gained accessible names, and the axe baseline is now empty.',
    href: docHref('Foundations/Accessibility'),
  },
  {
    date: 'Dec 17',
    dateTime: '2026-12-17',
    status: 'Added',
    title: 'TagInput',
    body: 'Turn typed or pasted values into removable tags, with full keyboard editing.',
    href: docHref('Components/Form/Tag Input'),
  },
]

const BADGE: Record<Status, 'success' | 'info'> = {
  Added: 'success',
  Improved: 'info',
}

const DOTS = cn(DOT_GRID, 'bg-size-[16px_16px]')

const LINK =
  'rounded-sm decoration-2 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--border-color-ds-focused)'

const STRETCH = 'after:absolute after:inset-0 after:content-[""]'

const StatusBadge: React.FC<{ status: Status; className?: string }> = ({
  status,
  className,
}) => (
  <Badge variant={BADGE[status]} rounded="full" size="sm" className={className}>
    {status}
  </Badge>
)

const Featured: React.FC = () => (
  <article
    data-cursor-target
    className="group/feat relative flex h-full flex-col"
  >
    <div
      aria-hidden
      inert
      className={cn(
        'relative flex h-72 items-center justify-center overflow-hidden rounded-lg bg-ds-elevation-surface select-none',
        DOTS
      )}
    >
      <RotatingDemo />
    </div>
    <h3 className="mt-space-xl text-ds-heading-2xl text-ds-default">
      {FEATURED.href ? (
        <Link
          href={FEATURED.href}
          className={cn(LINK, STRETCH, 'group-hover/feat:underline')}
        >
          {FEATURED.title}
        </Link>
      ) : (
        FEATURED.title
      )}
    </h3>
    <p className="mt-space-sm text-ds-body-lg text-ds-subtle">{FEATURED.body}</p>
    <div className="mt-auto flex items-center gap-space-sm pt-space-lg">
      <StatusBadge status="Added" />
      {FEATURED.href ? null : <ComingSoonBadge variant="light" />}
      <span aria-hidden className="size-1 rounded-full bg-ds-neutral-bold" />
      <time
        dateTime={FEATURED.dateTime}
        className="font-mono text-ds-label-sm text-ds-subtle"
      >
        {FEATURED.date}
      </time>
    </div>
  </article>
)

const Ledger: React.FC = () => (
  <ol className="relative flex flex-col">
    {UPDATES.map((update, index) => (
      <Reveal
        as="li"
        key={update.title}
        data-cursor-target
        className="group/row relative grid grid-cols-1 gap-space-md border-t border-ds-default py-space-lg first:border-t-0 first:pt-0 sm:grid-cols-[5.5rem_1fr]"
      >
        <time
          dateTime={update.dateTime}
          className="mp-anim mp-rise pt-0.5 font-mono text-ds-label-sm text-ds-subtle max-sm:hidden"
          style={{ '--mp-delay': `${index * 80}ms` } as React.CSSProperties}
        >
          {update.date}
        </time>
        <div
          className="mp-anim mp-rise flex flex-col items-start gap-space-xs"
          style={
            { '--mp-delay': `${index * 80 + 40}ms` } as React.CSSProperties
          }
        >
          <StatusBadge status={update.status} className="self-start" />
          <h3 className="text-ds-heading-lg text-ds-default">
            <Link
              href={update.href}
              className={cn(LINK, STRETCH, 'group-hover/row:underline')}
            >
              {update.title}
            </Link>
          </h3>
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-focus-within/row:grid-rows-[1fr] group-hover/row:grid-rows-[1fr] motion-reduce:transition-none [@media(hover:none)]:grid-rows-[1fr]">
            <p className="-translate-y-1 overflow-hidden text-ds-body-md text-ds-subtle opacity-0 transition-[opacity,translate] duration-300 ease-out group-focus-within/row:translate-y-0 group-focus-within/row:opacity-100 group-hover/row:translate-y-0 group-hover/row:opacity-100 motion-reduce:transition-none [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
              {update.body}
            </p>
          </div>
          <div className="mt-space-xs flex items-center gap-space-sm sm:hidden">
            <span aria-hidden className="w-6 border-t border-ds-default" />
            <time
              dateTime={update.dateTime}
              className="font-mono text-ds-label-sm text-ds-subtle"
            >
              {update.date}
            </time>
          </div>
        </div>
      </Reveal>
    ))}
  </ol>
)

export const WhatsNewSection: React.FC = () => (
  <CursorArea
    label="You"
    id="whats-new"
    aria-labelledby="whats-new-title"
    data-theme="dark"
    className="bg-ds-elevation-surface-sunken text-ds-default"
  >
    <div className="mx-auto max-w-6xl px-space-md py-space-xl md:py-24 lg:py-32">
      <Reveal className="flex flex-col gap-space-lg lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mp-anim mp-rise flex items-center gap-space-xs text-ds-label-sm tracking-[0.12em] text-ds-subtle uppercase">
            <span aria-hidden className="size-1.5 bg-ds-neutral-bold" />
            What&apos;s new
          </p>
          <h2
            id="whats-new-title"
            className="mp-anim mp-rise mt-space-md text-ds-heading-4xl leading-[1.05] text-ds-default [--mp-delay:80ms]"
          >
            What shipped <span className="text-ds-subtle">in December</span>
          </h2>
        </div>
        <div className="mp-anim mp-rise [--mp-delay:160ms]">
          <Link
            href={docHref('Changelog')}
            className={cn(
              'group/all inline-flex items-center gap-space-xs text-ds-body-lg font-semibold text-ds-default',
              LINK
            )}
          >
            Read the full changelog
            <FiArrowRight
              aria-hidden
              className="size-4 transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </Reveal>
      <div className="mt-space-2xl grid gap-space-2xl lg:grid-cols-2 lg:gap-0">
        <Reveal className="lg:pr-16">
          <div className="mp-anim mp-rise h-full">
            <Featured />
          </div>
        </Reveal>
        <div className="border-t border-ds-default pt-space-2xl lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16">
          <Ledger />
        </div>
      </div>
    </div>
  </CursorArea>
)
