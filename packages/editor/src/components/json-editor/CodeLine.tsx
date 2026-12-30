import { memo } from 'react'
import { cn } from '@ui/utils/tailwind'
import {
  indentGuideColumns,
  splitMarkers,
  type LinePiece,
  type MarkerToken,
} from './_utils/folding'
import { jsonTokenTone } from './_utils/json'
import { sameColumns, sameLineTokens } from './_utils/sameLineTokens'
import { tokenTones } from '@ui/components/code-block/styles'
import { jsonEditorStyles as styles } from './styles'

interface CodeLineProps {
  text: string
  tokens: MarkerToken[]
  markerColumns: number[]
  hasError: boolean
}

const pieceClass = (piece: LinePiece) =>
  piece.kind === 'marker'
    ? styles.foldMarker
    : tokenTones[jsonTokenTone(piece.types)]

const isSameLine = (previous: CodeLineProps, next: CodeLineProps) =>
  previous.text === next.text &&
  previous.hasError === next.hasError &&
  sameColumns(previous.markerColumns, next.markerColumns) &&
  sameLineTokens(previous.tokens, next.tokens)

const CodeLineView = ({
  text,
  tokens,
  markerColumns,
  hasError,
}: CodeLineProps) => (
  <div className={cn(styles.codeLine, hasError && styles.codeLineError)}>
    <span className={styles.indentGuides}>
      {indentGuideColumns(text).map(column => (
        <span
          key={column}
          className={styles.indentGuide}
          style={{ insetInlineStart: `${column}ch` }}
        />
      ))}
    </span>
    {splitMarkers(tokens, markerColumns).map((piece, index) => (
      <span key={index} className={pieceClass(piece)}>
        {piece.content}
      </span>
    ))}
  </div>
)

export const CodeLine = memo(CodeLineView, isSameLine)
