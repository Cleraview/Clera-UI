import type React from 'react'
import { ErrorScreen } from './ErrorScreen'
import { HomeNode } from './HomeNode'
import { pixelDrawMs } from './_utils/pixel'

const trip = (digit: number, order: number) =>
  digit === 2 && order >= 4 && order <= 9

export const ServerError: React.FC = () => (
  <ErrorScreen
    code="500"
    message="Be right back! We're gonna fix it"
    trip={trip}
    scene={<HomeNode start={pixelDrawMs('500') + 400} />}
  />
)
