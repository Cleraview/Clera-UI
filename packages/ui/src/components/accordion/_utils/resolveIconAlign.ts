import type { AccordionIconAlign } from '@/components/accordion/types'

export const resolveIconAlign = (
  iconAlign: AccordionIconAlign | undefined,
  hasDescription: boolean
): AccordionIconAlign => iconAlign ?? (hasDescription ? 'start' : 'center')
