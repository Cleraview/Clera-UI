import {
  toFrameBox,
  type Box,
} from '@/blocks/playground/_utils/inspectGeometry'

export const INSPECT_ROOT_ATTRIBUTE = 'data-inspect-root'

export interface InspectSurface {
  root: Element
  ownerDocument: Document
  ownerWindow: Window
  boxOf: (element: Element) => Box
  clientPoint: (x: number, y: number) => { x: number; y: number }
}

const rootIn = (container: ParentNode | null | undefined) =>
  container?.querySelector(`[${INSPECT_ROOT_ATTRIBUTE}]`) ?? null

export const inlineSurface = (
  frame: HTMLElement,
  zoom: number
): InspectSurface | null => {
  const root = rootIn(frame)
  if (!root) return null
  return {
    root,
    ownerDocument: document,
    ownerWindow: window,
    boxOf: element =>
      toFrameBox(element.getBoundingClientRect(), {
        rect: frame.getBoundingClientRect(),
        borderLeft: frame.clientLeft,
        borderTop: frame.clientTop,
        zoom,
      }),
    clientPoint: (x, y) => ({ x, y }),
  }
}

export const iframeSurface = (
  frame: HTMLElement,
  iframe: HTMLIFrameElement,
  zoom: number
): InspectSurface | null => {
  const frameDocument = iframe.contentDocument
  const frameWindow = iframe.contentWindow
  const root = rootIn(frameDocument)
  if (!frameDocument || !frameWindow || !root) return null
  const offsetLeft = iframe.offsetLeft + iframe.clientLeft
  const offsetTop = iframe.offsetTop + iframe.clientTop
  return {
    root,
    ownerDocument: frameDocument,
    ownerWindow: frameWindow,
    boxOf: element => {
      const rect = element.getBoundingClientRect()
      return {
        x: rect.left + offsetLeft,
        y: rect.top + offsetTop,
        width: rect.width,
        height: rect.height,
      }
    },
    clientPoint: (x, y) => {
      const frameRect = frame.getBoundingClientRect()
      return {
        x: (x - frameRect.left) / zoom - frame.clientLeft - offsetLeft,
        y: (y - frameRect.top) / zoom - frame.clientTop - offsetTop,
      }
    },
  }
}
