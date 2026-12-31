import React from 'react'

const line = 'h-0 flex-1 border-t border-ds-default'

export const OrDivider: React.FC = () => (
  <div
    aria-hidden="true"
    data-or-divider=""
    className="flex items-center gap-space-sm text-ds-label-sm text-ds-subtle sm:hidden"
  >
    <span className={line} />
    or
    <span className={line} />
  </div>
)
