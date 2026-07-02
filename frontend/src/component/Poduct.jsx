import React from 'react'
import "./Product.css"
import   Navbar from './Navbar'
import Content4 from './Content4'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Product = () => {
  return (
    <>
      <Navbar/>
      <div>
        <div className='product'>
          <h2>Zerodha Products</h2> <br />
          <p>Sleek, modern, and intuitive trading platforms</p>
          <p>Check out <a>our investment offerings <ArrowForwardIcon/></a></p>
        </div>
        <div className='imgkite'>
          <div className='ikite'>
          <img src="https://zerodha.com/static/images/products-kite.png" alt="" /></div>
          <div className='kite'>
            <div className='skite'>
            <h3>Kite</h3> <br />
            <p>Our ultra-fast flagship trading platform with streaming market data,
               advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.</p> <br />
          </div>
          <div className='icon'>
            
            <div className='arrows'>
             <a>Try demo<ArrowForwardIcon/></a></div>
            <div className='arrows'><a>Learn more<ArrowForwardIcon/></a></div>
          </div>
          <br />
          <div className='scr'>
            <img src="https://zerodha.com/static/images/google-play-badge.svg" alt="" />
            <img src="https://zerodha.com/static/images/appstore-badge.svg" alt="" />
          </div>
          </div>
        </div>
        <div className='sec'>
          <div className='console'>
          <h3>Console</h3>  <br />
          <p>The central dashboard for your Zerodha account. Gain insights into your 
            trades and investments with in-depth reports and visualisations.<br/><a>Learn more<ArrowForwardIcon/></a></p> <br />
            </div>
            <img src="https://zerodha.com/static/images/products-console.png" alt="" />
        </div>
        <div className='imgkite'>
          <div className='ikite'>
            <img src="https://zerodha.com/static/images/products-coin.png" alt="" /></div>
            <div className='kite'>
              <div className='skite'>
                <h3>Coin</h3>
                <p>Buy direct mutual funds online, commission-free, delivered directly to your 
                  Demat account. Enjoy the investment experience on your Android and iOS devices.<a>Coin<ArrowForwardIcon/></a> </p> <br />
              </div>
              <div className='icon'>
                <div className='scr'>
            <img src="https://zerodha.com/static/images/google-play-badge.svg" alt="" />
            <img src="https://zerodha.com/static/images/appstore-badge.svg" alt="" />
          </div>
              </div>
              </div>
              </div>
              <div className='sec'>
          <div className='console'>
          <h3>Kite Connect API</h3>  <br />
          <p>Build powerful trading platforms and experiences with our super simple
             HTTP/JSON APIs. If you are a startup, build your investment app and showcase it 
             to our clientbase.<br/><a>Kite Connect<ArrowForwardIcon/></a> </p> <br />
            </div>
            <img src="https://zerodha.com/static/images/kite-trade/landing.svg" alt="" />
           </div>
      
        </div>
      <Content4/>
    </>
  )
}

export default Product
