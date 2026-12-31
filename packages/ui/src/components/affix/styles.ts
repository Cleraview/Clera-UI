import { cva } from 'class-variance-authority'

export const affixStyles = cva('', {
  variants: {
    side: {
      top: 'sticky top-(--ds-affix-offset) z-10',
      bottom: 'sticky bottom-(--ds-affix-offset) z-10',
      none: '',
    },
  },
})
