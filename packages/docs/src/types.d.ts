declare module '!!css-loader!*' {
  const css: Array<[string, string, ...unknown[]]>
  export default css
}

declare module '*.png' {
  const src: string
  export default src
}
