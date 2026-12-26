import { newIssueUrl } from '@/utils/github/newIssueUrl'

describe('newIssueUrl', () => {
  it('opens a new issue with the title filled in', () => {
    expect(newIssueUrl('[Popover] ', 'https://github.com/acme/kit')).toBe(
      'https://github.com/acme/kit/issues/new?title=%5BPopover%5D%20'
    )
  })
})
