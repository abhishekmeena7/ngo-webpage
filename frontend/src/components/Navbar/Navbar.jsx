import React from 'react'

import "./Navbar.css"

const Navbar = () => {
  const logoUrl = "https://inamigosfoundation.org.in/public/storage/settings/174421468011.jpg";

  return (
    <header className='navbar'>
      <div className="navbar-inner">
        <div className="logo">
          <img src={logoUrl} alt="Inamigos Foundation logo" className="nav-logo" />
          <span className="logo-text">Inamigos</span>
        </div>

        <nav className='nav-links' aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
        </nav>

        <div className='nav-cta'>
          <span className="btn">Donate</span>
          <span className="btn">Contact</span>
        </div>
      </div>
    </header>
  )
}

export default Navbar