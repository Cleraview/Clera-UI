'use client'

import { ServerError } from '~/components/errors/ServerError'
import '~/styles/globals.css'

export default function GlobalError() {
  return (
    <html lang="en">
      <body>
        <ServerError />
      </body>
    </html>
  )
}
