import React from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Card({ title, children }) {
  const { colors } = useTheme()

  return (
    <div className={`${colors.card} p-4 rounded-2xl shadow-md mb-3`}>
      <h2 className="font-semibold mb-2">{title}</h2>
      {children}
    </div>
  )
}
