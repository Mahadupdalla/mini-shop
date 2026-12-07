import { createContext, useContext } from 'react'

export type Theme = 'light' | 'dark'

export type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
}

// The context starts empty. ThemeProvider fills it in.
export const ThemeContext = createContext<ThemeContextValue | null>(null)

// A custom hook so components can read the theme without props.
export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext)
  if (value === null) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return value
}
