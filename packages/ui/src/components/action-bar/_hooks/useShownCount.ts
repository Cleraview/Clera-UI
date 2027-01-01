'use client'

import { useState } from 'react'

export const useShownCount = (count: number) => {
  const [lastCount, setLastCount] = useState(count)
  if (count > 0 && count !== lastCount) setLastCount(count)
  return count > 0 ? count : lastCount
}
