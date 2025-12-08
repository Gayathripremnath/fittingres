import React from 'react';
import './Navbar.css'
import { Link, Outlet } from 'react-router-dom'

const Navbar = () => {
  return (
      <div className=''>
        <nav className='navb'>
          <h1>VELORA</h1>
          <input type="checkbox" id="menu-toggle" className="menu-toggle" />
          <label htmlFor="menu-toggle" className="hamburger">☰</label>
          <div className='nav-links'>
           <Link to='' className='linkk'>HOME</Link>
           <Link to='about' className='linkk'>ABOUT</Link>
           <Link to='contact' className='linkk'>CONTACT</Link>
           <Link to='design' className='linkk'>DESIGN</Link>
           <Link to='cart' className='linkk'>CART</Link>
          </div>
        </nav>
        </div>

  )
}

export default Navbar