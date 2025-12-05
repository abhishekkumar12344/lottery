import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import './DarkToggle.css'

const DarkToggle = () => {
  const { theme, toggle } = useContext(ThemeContext)
  return (
    <div className="theme-toggle" onClick={toggle} title="Toggle theme">
      {theme === 'dark' ? '🌙' : '☀️'}
    </div>
  )
}

export default DarkToggle
