export type DeviceFrame =
  | 'phone'
  | 'phone-classic'
  | 'phone-punch'
  | 'tablet'
  | 'none'

export type DeviceCategory = 'Mobile' | 'Tablet' | 'Desktop'

export interface DevicePreset {
  id: string
  label: string
  width: number
  height: number
  frame: DeviceFrame
  category: DeviceCategory
}

export const FILL_VIEWPORT = 'fill'
export const RESPONSIVE_VIEWPORT = 'responsive'

export const DEFAULT_RESPONSIVE_SIZE = { width: 400, height: 640 }

export const VIEWPORT_SIZE_LIMITS = { min: 240, max: 2560 }

export const DEVICE_PRESETS: DevicePreset[] = [
  {
    id: 'iphone-se',
    label: 'iPhone SE',
    width: 375,
    height: 667,
    frame: 'phone-classic',
    category: 'Mobile',
  },
  {
    id: 'iphone-17',
    label: 'iPhone 17',
    width: 402,
    height: 874,
    frame: 'phone',
    category: 'Mobile',
  },
  {
    id: 'iphone-air',
    label: 'iPhone Air',
    width: 420,
    height: 912,
    frame: 'phone',
    category: 'Mobile',
  },
  {
    id: 'iphone-17-pro-max',
    label: 'iPhone 17 Pro Max',
    width: 440,
    height: 956,
    frame: 'phone',
    category: 'Mobile',
  },
  {
    id: 'iphone-18-pro',
    label: 'iPhone 18 Pro',
    width: 402,
    height: 874,
    frame: 'phone',
    category: 'Mobile',
  },
  {
    id: 'iphone-18-pro-max',
    label: 'iPhone 18 Pro Max',
    width: 440,
    height: 956,
    frame: 'phone',
    category: 'Mobile',
  },
  {
    id: 'pixel-7',
    label: 'Pixel 7',
    width: 412,
    height: 915,
    frame: 'phone-punch',
    category: 'Mobile',
  },
  {
    id: 'galaxy-s8-plus',
    label: 'Samsung Galaxy S8+',
    width: 360,
    height: 740,
    frame: 'phone-punch',
    category: 'Mobile',
  },
  {
    id: 'galaxy-s20-ultra',
    label: 'Samsung Galaxy S20 Ultra',
    width: 412,
    height: 915,
    frame: 'phone-punch',
    category: 'Mobile',
  },
  {
    id: 'galaxy-z-fold-5',
    label: 'Samsung Galaxy Z Fold 5',
    width: 344,
    height: 882,
    frame: 'phone-punch',
    category: 'Mobile',
  },
  {
    id: 'ipad-mini',
    label: 'iPad Mini',
    width: 768,
    height: 1024,
    frame: 'tablet',
    category: 'Tablet',
  },
  {
    id: 'ipad-air',
    label: 'iPad Air',
    width: 820,
    height: 1180,
    frame: 'tablet',
    category: 'Tablet',
  },
  {
    id: 'ipad-pro',
    label: 'iPad Pro',
    width: 1024,
    height: 1366,
    frame: 'tablet',
    category: 'Tablet',
  },
  {
    id: 'surface-pro-7',
    label: 'Surface Pro 7',
    width: 912,
    height: 1368,
    frame: 'tablet',
    category: 'Tablet',
  },
  {
    id: 'nest-hub',
    label: 'Nest Hub',
    width: 1024,
    height: 600,
    frame: 'none',
    category: 'Desktop',
  },
  {
    id: 'laptop',
    label: 'Laptop',
    width: 1280,
    height: 800,
    frame: 'none',
    category: 'Desktop',
  },
  {
    id: 'desktop',
    label: 'Desktop',
    width: 1440,
    height: 900,
    frame: 'none',
    category: 'Desktop',
  },
  {
    id: 'desktop-hd',
    label: 'Desktop HD',
    width: 1920,
    height: 1080,
    frame: 'none',
    category: 'Desktop',
  },
]
