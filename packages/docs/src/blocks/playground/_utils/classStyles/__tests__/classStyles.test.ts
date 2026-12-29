import { collectClasses } from '../collectClasses'
import { CLASS_STYLES_ATTRIBUTE, injectClassStyles } from '../injectClassStyles'

describe('collectClasses', () => {
  it('gathers classes from className props and classNames records', () => {
    expect(
      collectClasses({
        className: 'p-8  border-4',
        classNames: { header: 'bg-lime-300', content: 'p-8 text-xl' },
        title: 'bg-not-a-class',
        items: [{ value: 'a', className: 'rounded-2xl' }],
      })
    ).toEqual(['bg-lime-300', 'border-4', 'p-8', 'rounded-2xl', 'text-xl'])
  })

  it('returns nothing without class props', () => {
    expect(collectClasses({ title: 'Hello', size: 'md' })).toEqual([])
  })
})

describe('injectClassStyles', () => {
  afterEach(() => injectClassStyles(document, ''))

  it('adds one style tag and updates it in place', () => {
    injectClassStyles(document, '.a{color:red}')
    injectClassStyles(document, '.b{color:blue}')
    const styles = document.head.querySelectorAll(
      `style[${CLASS_STYLES_ATTRIBUTE}]`
    )
    expect(styles).toHaveLength(1)
    expect(styles[0].textContent).toBe('.b{color:blue}')
  })

  it('removes the tag when there is nothing to add', () => {
    injectClassStyles(document, '.a{color:red}')
    injectClassStyles(document, '')
    expect(
      document.head.querySelector(`style[${CLASS_STYLES_ATTRIBUTE}]`)
    ).toBeNull()
  })
})
