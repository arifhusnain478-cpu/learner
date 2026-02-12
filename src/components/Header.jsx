import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <div>
    Header   
     <Link to="/">Home</Link>
    <Link to="/about">About</Link>
<NavLink
  to="/"
  className={({ isActive }) =>
    isActive
      ? "bg-blue text-white"
      : "bg-white text-black"
  }
>
  Home
</NavLink><NavLink
  to="/about"
  className={({ isActive }) =>
    isActive
      ? "bg-blue text-white"
      : "bg-white text-black"
  }
>
  about
</NavLink>


    </div>
  )
}

export default Header