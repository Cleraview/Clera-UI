import { focusRing } from '@ui/components/_core/focus'
import { cn } from '@ui/utils/tailwind'
import { NotFoundIllustration } from '@/components/NotFoundIllustration'

export const NOT_FOUND_ID = 'not-found--docs'
export const HOME_HREF = './?path=/docs/getting-started--docs'

export const NotFound = () => (
  <section
    aria-labelledby="not-found-title"
    className="sb-unstyled flex min-h-[60vh] flex-col items-center justify-center gap-space-md px-space-md py-space-xl text-center"
  >
    <NotFoundIllustration className="mb-space-md h-auto w-full max-w-80" />
    <h1
      id="not-found-title"
      className="m-0! text-ds-heading-2xl font-semibold text-ds-default"
    >
      You’ve travelled too far
    </h1>
    <p className="m-0! max-w-md text-ds-body-lg text-ds-subtle">
      We couldn’t find the page you’re looking for. It may have moved, or the
      link might be wrong.
    </p>
    <p className="m-0! text-ds-body-lg text-ds-default">
      Go{' '}
      <a
        href={HOME_HREF}
        target="_top"
        className={cn(
          'sb-unstyled rounded-ds-sm text-ds-info! underline! decoration-1! underline-offset-3! hover:decoration-2!',
          focusRing
        )}
      >
        Home
      </a>
    </p>
  </section>
)

NotFound.displayName = 'NotFound'
