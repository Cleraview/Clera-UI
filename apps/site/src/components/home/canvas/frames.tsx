import type React from 'react'
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Input,
  Progress,
  Switch,
} from '@clera/ui'
import { DemoFrame } from './DemoFrame'

export interface DemoState {
  notify: boolean
  created: boolean
  storage: number
  published: boolean
}

export const INITIAL_DEMO_STATE: DemoState = {
  notify: false,
  created: false,
  storage: 64,
  published: false,
}

export const FINAL_DEMO_STATE: DemoState = {
  notify: true,
  created: false,
  storage: 92,
  published: true,
}

export const FRAME_EDGES: Array<[string, string]> = [
  ['signup', 'team'],
  ['signup', 'usage'],
  ['team', 'release'],
  ['usage', 'release'],
]

const team = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Linus Torvalds']

export const DemoFrames: React.FC<{
  state: DemoState
  selected: string | null
}> = ({ state, selected }) => (
  <>
    <DemoFrame
      id="signup"
      label="Sign up"
      selected={selected === 'signup'}
      className="top-16 left-0"
    >
      <div className="flex flex-col gap-space-md">
        <Input label="Work email" value="ada@clera.dev" readOnly fullWidth />
        <div data-demo-target="notify" className="w-fit">
          <Switch label="Product updates" checked={state.notify} />
        </div>
        <div data-demo-target="create">
          <Button variant="primary" size="sm" fullWidth loading={state.created}>
            Create account
          </Button>
        </div>
      </div>
    </DemoFrame>

    <DemoFrame
      id="team"
      label="Team"
      selected={selected === 'team'}
      className="top-0 left-[36%]"
    >
      <div className="flex items-center justify-between gap-space-md">
        <div data-demo-target="team">
          <AvatarGroup size="md">
            {team.map(name => (
              <Avatar key={name} name={name} />
            ))}
          </AvatarGroup>
        </div>
        <Badge variant="outlineSuccess" size="sm" rounded="full">
          4 online
        </Badge>
      </div>
    </DemoFrame>

    <DemoFrame
      id="usage"
      label="Usage"
      selected={selected === 'usage'}
      className="top-[15.5rem] left-[33%]"
    >
      <div className="flex flex-col gap-space-md">
        <Progress label="Storage" value={state.storage} showValue />
        <div data-demo-target="upgrade" className="w-fit">
          <Button variant="outlineSecondary" size="sm">
            Upgrade plan
          </Button>
        </div>
      </div>
    </DemoFrame>

    <DemoFrame
      id="release"
      label="Release"
      selected={selected === 'release'}
      className="top-28 right-0"
    >
      <div className="flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <span className="text-ds-label-md text-ds-default">v1.4.0</span>
          <Badge
            variant={state.published ? 'success' : 'outlineSecondary'}
            size="sm"
            rounded="full"
          >
            {state.published ? 'Published' : 'Draft'}
          </Badge>
        </div>
        <div data-demo-target="publish">
          <Button variant="secondary" size="sm" fullWidth>
            Publish release
          </Button>
        </div>
      </div>
    </DemoFrame>
  </>
)
