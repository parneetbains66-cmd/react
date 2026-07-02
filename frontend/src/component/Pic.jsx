import React from 'react'
import "./Pic.css"

const Pic = () => {
  return (
    <div className='picture'>
        <div className='photo'>
        <img src="https://zerodha.com/static/images/landing.svg" alt="" />
      </div>
      <div className='para'>
        <h4>Invest in everything</h4>
        <p>online platform to invest in stock, derivatives, mutual
             funds, ETFs, bonds, and more</p>
        <button>Sign up for free</button>

      </div>
    </div>
  )
}

export default Pic
