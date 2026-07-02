import React from 'react'
import"./Support.css"
import   Navbar from './Navbar'
  import {
  FaSearch,
  FaPlusCircle,
  FaUserCircle,
  FaRupeeSign,
  FaCoins,
  FaBullseye,
  FaChevronDown,
} from "react-icons/fa";

import Content4 from './Content4'


const Support = () => {
  return (
    <>
    <Navbar/>
  

    <div className="support-container">
       <div className="search-area">
      <div className='ticket'>
      <h1>Support Portal</h1>
       <button className="ticket-btn">My tickets</button></div>

     
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Eg: How do I open my account, How do I activate F&O..."
          />
        </div>

       
      </div>

      <div className="content">
        <div className="left-section">
          <div className="row">
            <span>
              <FaPlusCircle />
              Account Opening
            </span>
            <FaChevronDown />
          </div>

          <div className="row">
            <span>
              <FaUserCircle />
              Your Zerodha Account
            </span>
            <FaChevronDown />
          </div>

          <div className="row">
            <span>
              <FaBullseye />
              Kite
            </span>
            <FaChevronDown />
          </div>

          <div className="row">
            <span>
              <FaRupeeSign />
              Funds
            </span>
            <FaChevronDown />
          </div>

          <div className="row">
            <span>
              <FaBullseye />
              Console
            </span>
            <FaChevronDown />
          </div>

          <div className="row">
            <span>
              <FaCoins />
              Coin
            </span>
            <FaChevronDown />
          </div>
        </div>

        <div className="right-section">
          <div className="notice-box">
            <ul>
              <li>Surveillance measure on scrips - June 2026</li>
              <li>Latest Intraday leverages and Square-off timings</li>
            </ul>
          </div>

          <div className="quick-links">
            <h3>Quick links</h3>

            <ol>
              <li>Track account opening</li>
              <li>Track segment activation</li>
              <li>Intraday margins</li>
              <li>Kite user manual</li>
              <li>Learn how to create a ticket</li>
            </ol>
          </div>
        </div>
      </div>
    </div>

    <Content4/>  
    </>
  )
}

export default Support
