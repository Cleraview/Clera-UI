import { render } from '@testing-library/react'
import { CodeBlock } from '@/components/code-block/CodeBlock'
import { axe } from '@/test-utils/axe'

describe('components/code-block accessibility', () => {
  it('has no violations for a code block', async () => {
    const { container } = render(
      <CodeBlock code={"const plan = 'team'"} language="ts" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
