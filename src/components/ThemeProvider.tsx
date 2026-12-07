import type { ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.ts'
import { ThemeContext } from '../ThemeContext.ts'
import type { Theme } from '../ThemeContext.ts'

// Wraps the app and shares the theme with every component inside it.
export function ThemeProvider({ children }: { children: ReactNode }) {
  // The chosen theme is remembered with our own useLocalStorage hook.
  const [theme, setTheme] = useLocalStorage<Theme>('mini-shop-theme', 'light')

  function toggleTheme() {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}
