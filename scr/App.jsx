import React from 'react'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './screens/Home'
import Sleep from './screens/Sleep'
import Wellness from './screens/Wellness'
import Progress from './screens/Progress'
import Settings from './screens/Settings'
import BottomMenu from './components/BottomMenu'
import Navbar from './components/Navbar'

function Layout() {
  const { colors } = useTheme()

  return (
    <div className={`${colors.background} ${colors.text} min-h-screen flex flex-col`}>
      <Navbar />
      <div className="flex-1 p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sleep" element={<Sleep />} />
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
      <BottomMenu />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout />
      </Router>
    </ThemeProvider>
  )
}
