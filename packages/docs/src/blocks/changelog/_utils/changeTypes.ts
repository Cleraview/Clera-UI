import type { BadgeProps } from '@ui/components/badge'
import type { ChangeType } from '@/utils/changelog/changelogData'

export interface ChangeTypeInfo {
  type: ChangeType
  label: string
  one: string
  short: string
  badge: NonNullable<BadgeProps['variant']>
}

const info = (
  type: ChangeType,
  label: string,
  one: string,
  short: string,
  badge: ChangeTypeInfo['badge']
): ChangeTypeInfo => ({ type, label, one, short, badge })

export const CHANGE_TYPES: ChangeTypeInfo[] = [
  info(
    'breaking',
    'Breaking changes',
    'breaking change',
    'Breaking',
    'destructive'
  ),
  info('feature', 'Features', 'feature', 'Feature', 'info'),
  info(
    'perf',
    'Performance',
    'performance improvement',
    'Performance',
    'primary'
  ),
  info('fix', 'Fixes', 'fix', 'Fix', 'success'),
  info(
    'a11y',
    'Accessibility',
    'accessibility fix',
    'Accessibility',
    'primary'
  ),
  info('style', 'Style', 'style change', 'Style', 'secondary'),
  info('types', 'TypeScript', 'type fix', 'TypeScript', 'secondary'),
  info('deprecation', 'Deprecations', 'deprecation', 'Deprecated', 'warning'),
  info(
    'dependencies',
    'Dependency updates',
    'dependency update',
    'Dependencies',
    'secondary'
  ),
]

export const changeTypeOf = (type: ChangeType) =>
  CHANGE_TYPES.find(item => item.type === type) ?? CHANGE_TYPES[3]
