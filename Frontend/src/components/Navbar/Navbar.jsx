import React,{useState} from 'react'
import './Navbar.css'
import { assets }from '../../assets/assets'
import { Link } from 'react-router-dom'

const Navbar = ({ setShowLogin }) => {
    const[menu,setMenu]= useState("home");
  return (
    <div className='navbar'>
        <Link to='/'><img src={assets.logo} alt="logo" className='logo' /></Link>
        <ul className="navbar_menu">
            <li onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>
                <Link to="/">home</Link>
            </li>
            <li onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>
                <a href="#explore-menu">menu</a>
            </li>
            <li onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>
                <a href="#app-download">mobile-app</a>
            </li>
            <li onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>
                <a href="#footer">contact-us</a>
            </li>
        </ul>    
            <div className="navbar_right">   
                <img src={assets.search_icon} alt=""/>
                <div className="navbar_search-icon">
                    <Link to='/cart'><img src={assets.basket_icon} alt="cart" /></Link>
                    <div className='dot'></div>
                </div>
                <button onClick={()=>setShowLogin(true)}> sign in</button>
            </div>
    </div>
  )
}

export default Navbar
