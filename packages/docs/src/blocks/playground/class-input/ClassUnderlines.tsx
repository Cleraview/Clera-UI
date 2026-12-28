import { useInputMirror } from './_hooks/useInputMirror'
import type { ClassTokenPart } from './_utils/classes'
import { classInputStyles as styles } from './styles'

interface ClassUnderlinesProps {
  value: string
  parts: ClassTokenPart[]
  getInput: () => HTMLInputElement | null
  container: HTMLElement | null
}

export const ClassUnderlines = ({
  value,
  parts,
  getInput,
  container,
}: ClassUnderlinesProps) => {
  const { style, scrollLeft } = useInputMirror(getInput, container, value)
  const hasMarks = parts.some(part => part.status !== 'plain')

  if (!hasMarks || !style) return null

  return (
    <div aria-hidden className={styles.underlines} style={style}>
      <span
        data-testid="class-underlines"
        className={styles.underlineText}
        style={{ transform: `translateX(${-scrollLeft}px)` }}
      >
        {parts.map(part =>
          part.status === 'plain' ? (
            part.text
          ) : (
            <span
              key={part.start}
              data-status={part.status}
              className={styles.markedClass[part.status]}
            >
              {part.text}
            </span>
          )
        )}
      </span>
    </div>
  )
}
