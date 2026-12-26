import type React from 'react'
import './drawer.style.css'

export interface DrawerLabelProps {
  text: string
  index: number
  count: number
  open: boolean
}

export const DrawerLabel: React.FC<DrawerLabelProps> = ({
  text,
  index,
  count,
  open,
}) => (
  <span
    data-state={open ? 'open' : 'closed'}
    className="drawer-label"
    style={{ '--menu-i': index, '--menu-n': count } as React.CSSProperties}
  >
    <span className="sr-only">{text}</span>
    <span aria-hidden>
      {Array.from(text).map((char, charIndex) => (
        <span
          key={`${char}-${charIndex}`}
          className="drawer-char"
          style={{ '--char-i': charIndex } as React.CSSProperties}
        >
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </span>
  </span>
)
