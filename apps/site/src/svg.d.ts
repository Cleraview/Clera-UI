declare module '*.svg' {
  import type React from 'react'
  const SvgComponent: React.FC<React.SVGProps<SVGSVGElement>>
  export default SvgComponent
}
