import { z } from 'zod'
import { checkClassName } from './checkClassName'

export const classNameSchema = z.string().superRefine((value, context) => {
  checkClassName(value).forEach(message =>
    context.addIssue({ code: 'custom', message })
  )
})

export const classNameErrors = (value: string): string[] => {
  const result = classNameSchema.safeParse(value)
  return result.success ? [] : result.error.issues.map(issue => issue.message)
}
