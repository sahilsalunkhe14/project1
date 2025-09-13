import React from 'react'
import {assets} from '../assets/assets'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <img  src={assets.logo} alt=''/>
      <ul>
        <NavLink>
            <li>Home</li>
        </NavLink>
         <NavLink>
            <li>All Doctors</li>
        </NavLink>
        <NavLink>
            <li>About</li>
        </NavLink>
        <NavLink>
            <li>Contact</li>
        </NavLink>
        
      </ul>
      <div>
        
      </div>
    </div>
  )
}

export default Navbar
