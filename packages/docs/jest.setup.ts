import '@testing-library/jest-dom'
import { configure } from '@testing-library/react'

configure({ asyncUtilTimeout: 5000 })

if (typeof HTMLCanvasElement !== 'undefined')
  Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
    value: () => null,
  })
