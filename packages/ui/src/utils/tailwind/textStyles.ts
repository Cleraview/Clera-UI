const FONT_SIZE = /^(2xs|xs|sm|mono|base|md|lg|xl|[2-9]xl)$/
const TEXT_SIZE_STYLE = /^ds-(display|heading|body|label)-/
const TEXT_DECORATION_STYLE =
  /^ds-(code-(lg|md|sm)|link-(default|subtle)|helper-(text|error)|muted|strong|italic)$/

const isTextStyle = (value: string) =>
  TEXT_SIZE_STYLE.test(value) || TEXT_DECORATION_STYLE.test(value)

export const isTextSize = (value: string) =>
  FONT_SIZE.test(value) || TEXT_SIZE_STYLE.test(value)

export const isAnyTextColor = (value: string) => !isTextStyle(value)

export const isTextColor = (value: string) =>
  value.startsWith('ds-') && !isTextStyle(value)

export const isTextStyleClass = (className: string) => {
  const baseClass = className.slice(className.lastIndexOf(':') + 1)
  return baseClass.startsWith('text-') && isTextStyle(baseClass.slice(5))
}
