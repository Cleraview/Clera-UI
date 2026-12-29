import { ClassNameInput } from './ClassNameInput'
import { classNameErrors } from './_utils/classes'
import { classInputStyles as styles } from './styles'

interface ClassPropInputProps {
  id: string
  value: string
  onChange: (value: string) => void
  onBlur: () => void
}

export const ClassPropInput = ({
  id,
  value,
  onChange,
  onBlur,
}: ClassPropInputProps) => {
  const errors = classNameErrors(value)
  const errorId = errors.length ? `${id}-error` : undefined

  return (
    <div className="flex flex-col gap-1">
      <ClassNameInput
        id={id}
        value={value}
        errorId={errorId}
        onChange={onChange}
        onBlur={onBlur}
      />
      {errorId && (
        <ul id={errorId} className={styles.propErrors}>
          {errors.map(message => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
