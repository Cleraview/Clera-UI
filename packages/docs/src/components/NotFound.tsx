export const NOT_FOUND_ID = 'not-found--docs'

export const NotFound = () => (
  <section
    aria-labelledby="not-found-title"
    className="sb-unstyled flex min-h-[60vh] flex-col items-center justify-center gap-space-sm px-space-md py-space-xl text-center"
  >
    <p className="m-0! font-mono text-label-md! font-semibold text-ds-accent-violet">
      404
    </p>
    <h1
      id="not-found-title"
      className="m-0! text-heading-2xl font-semibold text-ds-default"
    >
      Page not found
    </h1>
    <p className="m-0! max-w-md text-body-lg text-ds-subtle">
      This page does not exist or is no longer public. Component examples live
      on each component page, under Examples and Playground.
    </p>
  </section>
)

NotFound.displayName = 'NotFound'
