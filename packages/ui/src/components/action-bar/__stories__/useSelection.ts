import { useState } from 'react'

export const useSelection = (ids: string[], initial: string[] = []) => {
  const [selected, setSelected] = useState(initial)

  const toggle = (id: string) =>
    setSelected(current =>
      current.includes(id)
        ? current.filter(entry => entry !== id)
        : [...current, id]
    )

  return {
    selected,
    toggle,
    clear: () => setSelected([]),
    selectAll: () => setSelected(ids),
  }
}
