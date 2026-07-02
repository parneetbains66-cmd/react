import React from 'react'
import "./Content1.css"

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Content1 = () => {
  return (
    <div className='work'>
        <div className='work1'>
        <h2> Trust with confidence</h2>
        <div className='hy'>
        <h3>Customer-first always</h3>
        <p>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p></div>
         <div className='hy'>
         <h3>No spam or gimmicks</h3>
         <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a>Our philosophies.</a></p></div>
         <div className='hy'>
         <h3>The Zerodha universe</h3>
         <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p></div>
         <div className='hy'>
          <h3>Do better with money</h3>
         <p>With initiatives like <a>Nudge </a>and <a>Kill Switch,</a> we don't just facilitate transactions, but actively help you do better with your money.</p></div>
    </div>
    <div className='work2'>
        <img src="https://zerodha.com/static/images/ecosystem.png" alt="" />
        <div className='set1'><a >Explore our product<ArrowForwardIcon/></a>
        <a >Try kite demo<ArrowForwardIcon/></a></div>
        
    </div>
    
    </div>
  
  )
}

export default Content1
