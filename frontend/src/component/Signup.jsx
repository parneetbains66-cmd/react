import React from 'react'
import "./Signup.css"
import   Navbar from './Navbar'
import Content3 from './Content3'
import Content4 from './Content4'

const Signup = () => {
  return (
   <div > 
    <Navbar/>
         

      <div className='detail'>
      <h2>Open a free demat and trading account online</h2>
<p>Start investing brokerage free and join a community of 1.6+ crore investors and traders</p>
</div>


<div className='login'>
  <div className='set'>
  <img src="https://zerodha.com/static/images/account_open.svg" alt="" /></div>
  <div className='get'>
    <div className='hnji'>
    <h2>Signup now</h2>
    <p>Or track your existing application</p>
    <div className='flag'>
      <div className='num'>
      <img src="https://zerodha.com/static/images/india-flag.svg" alt="" />+91</div>
    
<input type="text" placeholder='Enter your mobile number'/></div>
  </div>
  <button> Get OTP</button>
  <div className='details'>
  <p>By proceeding, you agree to the Zerodha <a>terms & privacy policy</a></p><hr />
  <p>Looking to open NRI account? <a>Click here</a></p></div>

</div>
</div>

    
    <Content3/>
    <Content4/>
    </div>
      
    
  )
}

export default Signup
