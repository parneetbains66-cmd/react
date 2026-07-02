import React from 'react'
import "./Navbar.css"
import MenuIcon from '@mui/icons-material/Menu';
import {Link} from "react-router-dom"


const Navbar = () => {
  return (
    <div className='head'>
        <img src="https://zerodha.com/static/images/logo.svg" alt="" />
        <div className='icons'>
          <a> <Link to="/signup">Signup</Link></a>
          <a><Link to="/about">About</Link></a>
          <a> <Link to="/product">Products </Link></a>
          <a> <Link to="/price">Pricing</Link></a>
          <a><Link to="/support">Support </Link></a>
          <MenuIcon/>
          

        </div>
    </div>
  )
}

export default Navbar
