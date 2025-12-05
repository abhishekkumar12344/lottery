import React from 'react'
import './Footer.css'

const Footer = () => (
  <footer className="site-footer">
    <div className="container">
      <div>© {new Date().getFullYear()} Luckify Lottery — All Rights Reserved</div>
      <div className="socials">Follow us: <a href="#">Instagram</a> • <a href="#">Facebook</a></div>
    </div>
  </footer>
)

export default Footer
