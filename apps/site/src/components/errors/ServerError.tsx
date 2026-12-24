import type React from 'react'
import { ErrorScreen } from './ErrorScreen'
import { ReloadNode } from './ReloadNode'
import { pixelDrawMs } from './_utils/pixel'

const trip = (digit: number, order: number) =>
  digit === 2 && order >= 4 && order <= 9

export const ServerError: React.FC = () => (
  <ErrorScreen
    code="500"
    messages={["Be right back! We're gonna fix it"]}
    trip={trip}
    scene={<ReloadNode start={pixelDrawMs('500') + 400} />}
  />
)
