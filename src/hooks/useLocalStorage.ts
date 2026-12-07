import { useEffect, useState } from 'react'

// A custom hook: works like useState, but the value is also kept in
// localStorage, so it is still there after the page is refreshed.
export function useLocalStorage<T>(key: string, initialValue: T) {
  // The function runs only on the first render: load the saved value once.
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue : (JSON.parse(saved) as T)
    } catch {
      return initialValue
    }
  })

  // Save after every render where the value changed.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be full or blocked. The app still works for this visit.
    }
  }, [key, value])

  // "as const" keeps this as a pair [value, setValue], like useState returns
  return [value, setValue] as const
}
