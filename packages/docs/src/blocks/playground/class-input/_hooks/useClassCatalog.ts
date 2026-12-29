import { useEffect, useState } from 'react'
import {
  loadClassCatalog,
  readClassCatalog,
} from '@/blocks/playground/class-input/_utils/classes'

export const useClassCatalog = () => {
  const [catalog, setCatalog] = useState(readClassCatalog)

  useEffect(() => {
    if (catalog) return
    let isActive = true
    loadClassCatalog()
      .then(loaded => {
        if (isActive) setCatalog(loaded)
      })
      .catch(() => undefined)
    return () => {
      isActive = false
    }
  }, [catalog])

  return catalog
}
