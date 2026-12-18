import React from 'react'
import { HeadersMdx } from '@storybook/addon-docs/blocks'
import { NoticeSlot } from './NoticeSlot'
import { StatusBadge } from './StatusBadge'

type HeadingProps = React.ComponentProps<'h2'>

const headers = HeadersMdx as Record<string, React.FC<HeadingProps>>
const MdxH1 = headers.h1
const MdxH2 = headers.h2

export const NoticeTitle: React.FC<HeadingProps> = ({ children, ...props }) => {
  const content = (
    <>
      {children}
      <StatusBadge className="relative -top-1 ml-space-sm align-middle" />
    </>
  )
  return MdxH1 ? (
    <MdxH1 {...props}>{content}</MdxH1>
  ) : (
    <h1 {...props}>{content}</h1>
  )
}

export const NoticeHeading: React.FC<HeadingProps> = props => (
  <>
    {MdxH2 ? <MdxH2 {...props} /> : <h2 {...props} />}
    {props.id ? (
      <NoticeSlot placement={{ section: props.id }} className="my-space-md" />
    ) : null}
  </>
)
