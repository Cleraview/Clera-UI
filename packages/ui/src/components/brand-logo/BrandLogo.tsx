import Link from 'next/link'
import DefaultBrandLogo from '@/assets/logo/brand/brand-logo.svg'
import ConsoleBrandLogo from '@/assets/logo/brand/brand-console-logo.svg'
import { styles } from './styles'

export type BrandLogoProps = {
  variant?: 'default' | 'console'
  'aria-label'?: string
}

const defaultLabels = {
  default: 'Clera home',
  console: 'Clera Console home',
} as const

export const BrandLogo = ({
  variant = 'default',
  'aria-label': ariaLabel,
}: BrandLogoProps) => {
  return (
    <Link
      href={'/'}
      aria-label={ariaLabel ?? defaultLabels[variant]}
      className={styles.wrapper}
    >
      {variant === 'default' ? (
        <DefaultBrandLogo aria-hidden className={styles.svg} />
      ) : (
        <ConsoleBrandLogo aria-hidden className={styles.svg} />
      )}
    </Link>
  )
}
