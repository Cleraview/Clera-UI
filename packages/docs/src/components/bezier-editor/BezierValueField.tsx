import React from 'react'
import { Input } from '@ui/components/form'

export const BezierValueField: React.FC<{ value: string }> = ({ value }) => (
  <Input
    label=""
    aria-label="Curve value"
    inputSize="md"
    fullWidth
    readOnly
    value={value}
  />
)
