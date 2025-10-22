import React from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="flex justify-between items-center px-4 py-3 shadow-md">
      <h1 className="text-xl font-semibold">Minha Rotina</h1>
      <button
        onClick={toggleTheme}
        className="bg-rose-300 dark:bg-gray-700 px-3 py-1 rounded-md"
      >
        {theme === 'soft' ? '🌙' : '☀️'}
      </button>
    </header>
  )
}
