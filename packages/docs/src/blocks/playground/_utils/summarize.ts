import type {
  AccessibilityReport,
  AccessibilityStatus,
} from '@/blocks/playground/_hooks/useAccessibilityCheck'
import { plural } from '@/utils/text/plural'

export const summarize = (
  status: AccessibilityStatus,
  report?: AccessibilityReport
) => {
  if (status === 'error') return 'The check could not run'
  if (status === 'running' || !report) return 'Checking the preview'
  const parts = [
    plural(report.violations.length, 'violation'),
    plural(report.passes.length, 'pass', 'passes'),
  ]
  if (report.incomplete.length > 0)
    parts.push(`${report.incomplete.length} to review`)
  return parts.join(', ')
}
