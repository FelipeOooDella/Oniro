import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function BottomMenu() {
  const location = useLocation()

  const menu = [
    { name: 'Home', path: '/' },
    { name: 'Sono', path: '/sleep' },
    { name: 'Bem-estar', path: '/wellness' },
    { name: 'Progresso', path: '/progress' },
    { name: 'Config.', path: '/settings' },
  ]

  return (
    <nav className="flex justify-around bg-gray-800 text-white py-2 rounded-t-2xl">
      {menu.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`text-sm ${
            location.pathname === item.path ? 'font-bold underline' : ''
          }`}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  )
}
