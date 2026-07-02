import React from 'react'
import "./Content2.css"
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Content2 = () => {
  return (
    
    <div>
        <div className='pic1'>
        <img src="https://zerodha.com/static/images/kc-logo-landing.svg" alt="" />
        <p>Need more? Build your own trading and investing experience with Kite Connect, simple HTTP APIs to place orders, stream market data, manage your account, and more.<a>Explore<ArrowForwardIcon/></a></p>
        <img src="https://zerodha.com/static/images/kc-banner-image.svg" alt="" />
        </div>


        <div className='pic2'>
            <div className='left'>
            <h2>Unbeatable pricing</h2>
<p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.<a>See pricing <ArrowForwardIcon/></a></p>
</div>


<img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />


<img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />

<img src="https://zerodha.com/static/images/other-trades.svg" alt="" /> 


</div>
  


   <div className='versity'>
    <img src="https://zerodha.com/static/images/index-education.svg" alt="" />
    <div className='work4'>
    <h3>Free and open market Education</h3>
    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading. <br />
     </p><br />
     <div className='arrow1'>
     <a >Varsity<ArrowForwardIcon/></a></div>
     <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p><br />
    <div className='arrow1'>
      <a >TradingQ&A<ArrowForwardIcon/></a></div>
     </div>
     </div>
   </div>
    
  )
}

export default Content2
