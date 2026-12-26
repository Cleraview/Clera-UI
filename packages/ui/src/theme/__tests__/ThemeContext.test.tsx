import { act, render, screen } from '@testing-library/react'
import { getInitialTheme, THEME_STORAGE_KEY, ThemeProvider, useTheme } from '..'

const Probe = () => {
  const { theme, handleSetTheme } = useTheme()
  return (
    <button type="button" onClick={() => handleSetTheme('light')}>
      {theme}
    </button>
  )
}

describe('theme/ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('renders light first whatever is stored, so server and client markup match', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    const renders: string[] = []
    const Recorder = () => {
      renders.push(useTheme().theme)
      return null
    }
    render(
      <ThemeProvider>
        <Recorder />
      </ThemeProvider>
    )
    expect(renders[0]).toBe('light')
    expect(renders.at(-1)).toBe('dark')
  })

  it('applies the stored theme after mount', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    )
    expect(screen.getByRole('button')).toHaveTextContent('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('keeps a dark root while it reads the stored theme', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    document.documentElement.setAttribute('data-theme', 'dark')
    const seen: (string | null)[] = []
    const observer = new MutationObserver(() =>
      seen.push(document.documentElement.getAttribute('data-theme'))
    )
    observer.observe(document.documentElement, { attributes: true })
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    )
    observer.disconnect()
    expect(seen).not.toContain(null)
  })

  it('switches theme and updates the root and storage', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    )
    act(() => screen.getByRole('button').click())
    expect(document.documentElement).not.toHaveAttribute('data-theme')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })

  it('falls back to light for missing or unknown stored values', () => {
    expect(getInitialTheme()).toBe('light')
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia')
    expect(getInitialTheme()).toBe('light')
    localStorage.setItem(THEME_STORAGE_KEY, 'system')
    expect(getInitialTheme()).toBe('system')
  })
})
