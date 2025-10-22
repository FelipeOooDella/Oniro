import React, { createContext, useContext, useState } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('soft')

  const toggleTheme = () => {
    setTheme(theme === 'soft' ? 'dark' : 'soft')
  }

  const colors =
    theme === 'soft'
      ? {
          background: 'bg-rose-100',
          text: 'text-gray-900',
          card: 'bg-white/70',
        }
      : {
          background: 'bg-gray-900',
          text: 'text-gray-100',
          card: 'bg-gray-800/70',
        }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
