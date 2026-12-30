import { Badge } from '@ui/components/badge'
import { JSON_TYPE_LABELS, type JsonValueType } from './_utils/json'
import { jsonEditorStyles, typeBadgeVariants } from './styles'

interface JsonTypeBadgeProps {
  type: JsonValueType
  icon?: React.ReactNode
}

export const JsonTypeBadge = ({ type, icon }: JsonTypeBadgeProps) => (
  <Badge
    size="xs"
    variant={typeBadgeVariants[type]}
    icon={icon}
    iconPosition="right"
    className={jsonEditorStyles.typeBadge}
  >
    {JSON_TYPE_LABELS[type]}
  </Badge>
)
