import type { AppProps } from 'next/app'
import { NavigationProgress } from '@clera/ui'
import '@clera/ui/styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <NavigationProgress timeout={2000} />
      <Component {...pageProps} />
    </>
  )
}
