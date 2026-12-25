import type React from 'react'
import { ErrorScreen } from './ErrorScreen'
import { ReloadNode } from './ReloadNode'
import { pixelDrawMs } from './_utils/pixel'
import { trip } from '~/components/errors/_utils/trip'

export const ServerError: React.FC = () => (
  <ErrorScreen
    code="500"
    messages={["Be right back! We're gonna fix it"]}
    trip={trip}
    scene={<ReloadNode start={pixelDrawMs('500') + 400} />}
  />
)
