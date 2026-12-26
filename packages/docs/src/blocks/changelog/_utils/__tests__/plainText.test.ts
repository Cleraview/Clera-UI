import { plainText } from '@/blocks/changelog/_utils/plainText'

describe('plainText', () => {
  it('joins nested text and code values', () => {
    expect(
      plainText([
        {
          type: 'paragraph',
          children: [
            { type: 'text', value: 'Add' },
            { type: 'inlineCode', value: 'TagInput' },
            { type: 'strong', children: [{ type: 'text', value: 'now' }] },
          ],
        },
      ])
    ).toBe('Add TagInput now')
  })
})
