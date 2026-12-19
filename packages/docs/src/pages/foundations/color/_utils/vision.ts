export type VisionMode = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia'

export const VISION_MODES: { mode: VisionMode; label: string; note: string }[] =
  [
    { mode: 'none', label: 'Typical', note: 'How most people see the chart.' },
    {
      mode: 'protanopia',
      label: 'Protanopia',
      note: 'Red cones missing. Reds look dark and blend with greens.',
    },
    {
      mode: 'deuteranopia',
      label: 'Deuteranopia',
      note: 'Green cones missing. The most common type. Greens and reds look alike.',
    },
    {
      mode: 'tritanopia',
      label: 'Tritanopia',
      note: 'Blue cones missing. Rare. Blues and greens drift together.',
    },
  ]

export const VISION_MATRICES: Record<Exclude<VisionMode, 'none'>, number[]> = {
  protanopia: [
    0.152286, 1.052583, -0.204868, 0, 0, 0.114503, 0.786281, 0.099216, 0, 0,
    -0.003882, -0.048116, 1.051998, 0, 0, 0, 0, 0, 1, 0,
  ],
  deuteranopia: [
    0.367322, 0.860646, -0.227968, 0, 0, 0.280085, 0.672501, 0.047413, 0, 0,
    -0.01182, 0.04294, 0.968881, 0, 0, 0, 0, 0, 1, 0,
  ],
  tritanopia: [
    1.255528, -0.076749, -0.178779, 0, 0, -0.078411, 0.930809, 0.147602, 0, 0,
    0.004733, 0.691367, 0.3039, 0, 0, 0, 0, 0, 1, 0,
  ],
}
