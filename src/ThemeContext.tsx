import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage.ts'

type Theme = 'light' | 'dark'

type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
}

// The context starts empty. ThemeProvider fills it in.
const ThemeContext = createContext<ThemeContextValue | null>(null)

// Wraps the app and shares the theme with every component inside it.
export function ThemeProvider({ children }: { children: ReactNode }) {
  // The chosen theme is remembered with our own useLocalStorage hook.
  const [theme, setTheme] = useLocalStorage<Theme>('mini-shop-theme', 'light')

  function toggleTheme() {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

// A custom hook so components can read the theme without props.
export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext)
  if (value === null) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return value
}
