import React from 'react'
import './Header.css';

const Header = () => {
  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p> Choose from a diverse menu featuring a delectable array is to satisfy your craving and elevate your dining experience. </p>
        <button onClick={() => document.getElementById('explore-menu').scrollIntoView({ behavior: 'smooth' })}> View Menu</button>
      </div>
    </div>
  )
}

export default Header