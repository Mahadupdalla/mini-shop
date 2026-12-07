import { useTheme } from '../ThemeContext.tsx'

// Reads the theme from context. No props are passed to this component.
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  )
}
