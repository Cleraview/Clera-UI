import * as React from 'react'
import * as ReactDOM from 'react-dom'
import * as Clera from '@clera/ui'

const loadScript = src =>
  new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.onload = resolve
    script.onerror = () => reject(new Error(`${src} did not load`))
    document.head.append(script)
  })

Object.assign(window, { React, ReactDOM })
await loadScript('/umd/clera-ui.min.js')

window.exportedNames = {
  module: Object.keys(Clera).sort(),
  umd: Object.keys(window.CleraUI).sort(),
}
