'use client'

import { ActionBarButton } from './ActionBarButton'
import { ActionBarMenu } from './ActionBarMenu'
import { ActionBarSeparator } from './ActionBarSeparator'
import type { ActionBarAction } from './types'

interface ActionBarActionsProps {
  actions: ActionBarAction[]
}

export const ActionBarActions = ({ actions }: ActionBarActionsProps) => (
  <>
    {actions.map((action, index) => {
      const key = action.id ?? index
      if (action.type === 'separator') {
        return <ActionBarSeparator key={key} className={action.className} />
      }
      if (action.items) {
        const { id: _id, type: _type, ...menuProps } = action
        return <ActionBarMenu key={key} {...menuProps} />
      }
      const { id: _id, type: _type, items: _items, onSelect, ...props } = action
      return <ActionBarButton key={key} {...props} onClick={() => onSelect()} />
    })}
  </>
)
