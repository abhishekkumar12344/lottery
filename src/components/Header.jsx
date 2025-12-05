import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">Luckify <span>🎟️</span></Link>
        <nav>
          <ul className={open ? 'open' : ''}>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/lotteries">Lotteries</NavLink></li>
            <li><NavLink to="/results">Results</NavLink></li>
            <li><NavLink to="/dashboard">Dashboard</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <Link to="/lotteries" className="btn-primary">Buy Ticket</Link>
          <div className="menu-toggle" onClick={()=>setOpen(o=>!o)}>☰</div>
        </div>
      </div>
    </header>
  )
}

export default Header
