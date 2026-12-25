import { cssVar } from '@/utils/styles/cssVar'

const TRAIL = cssVar('text-color-ds-accent-violet')

export const NotFoundIllustration = ({ className }: { className?: string }) => (
  <svg
    aria-hidden
    focusable="false"
    viewBox="0 0 340 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <ellipse
      cx="140"
      cy="204"
      rx="108"
      ry="8"
      fill={cssVar('background-color-ds-accent-gray-subtlest')}
    />
    <path
      d="M40 62 L100 46 L100 180 L40 196 Z"
      fill={cssVar('background-color-ds-accent-blue-subtlest')}
    />
    <path
      d="M100 46 L160 62 L160 196 L100 180 Z"
      fill={cssVar('background-color-ds-accent-blue-subtler')}
    />
    <path
      d="M160 62 L220 46 L220 180 L160 196 Z"
      fill={cssVar('background-color-ds-accent-blue-subtlest')}
    />
    <path
      d="M52 92 C 70 86, 82 100, 92 94 M112 128 C 126 120, 138 134, 150 126 M172 88 C 186 80, 198 94, 210 86"
      stroke={cssVar('text-color-ds-subtlest')}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M66 164 C 86 156, 76 118, 106 116 C 136 114, 140 150, 170 140 C 196 131, 196 96, 232 84 C 258 76, 270 70, 284 62"
      stroke={TRAIL}
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="0.5 9"
    />
    <circle
      cx="66"
      cy="164"
      r="7"
      fill={cssVar('background-color-ds-elevation-surface')}
      stroke={TRAIL}
      strokeWidth="3"
    />
    <circle cx="66" cy="164" r="2.5" fill={TRAIL} />
    <path d="M286 60 L326 30 L306 72 Z" fill={TRAIL} />
    <path
      d="M306 72 L326 30 L300 62 L302 80 Z"
      fill={cssVar('background-color-ds-accent-violet-bolder')}
    />
    <path
      d="M254 30 h8 M258 26 v8 M312 104 h6 M315 101 v6 M238 132 h6 M241 129 v6"
      stroke={cssVar('text-color-ds-subtlest')}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
)

NotFoundIllustration.displayName = 'NotFoundIllustration'
