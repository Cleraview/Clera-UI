'use client'

import type React from 'react'
import NextLink, { useLinkStatus } from 'next/dist/client/app-dir/link'

export { useLinkStatus }

type LinkProps = React.ComponentProps<typeof NextLink>

export default function Link({ prefetch = false, ...props }: LinkProps) {
  return <NextLink prefetch={prefetch} {...props} />
}
