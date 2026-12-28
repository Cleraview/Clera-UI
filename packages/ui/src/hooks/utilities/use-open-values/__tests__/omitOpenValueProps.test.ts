import { omitOpenValueProps } from '..'

describe('omitOpenValueProps', () => {
  it('drops the value props and keeps HTML attributes', () => {
    expect(
      omitOpenValueProps({
        type: 'single',
        value: 'billing',
        defaultValue: 'billing',
        onValueChange: () => {},
        collapsible: false,
        id: 'faq',
        'aria-label': 'Questions',
      })
    ).toEqual({ id: 'faq', 'aria-label': 'Questions' })
  })
})
