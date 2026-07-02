import React from 'react'
import "./Price.css"
import   Navbar from './Navbar'
import Content4 from './Content4'


const Price = () => {
  return (
    <>
    
      <Navbar/>
    <div className='charge'>
        <h6>Charges</h6>
<p>List of all charges and taxes</p>
    </div>
    
    <div className='twenty'>
        <div className='free'>
            <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
            <h6>Free equity delivery</h6>
           <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>

        <div className='free'>
            <img src="https://zerodha.com/static/images/other-trades.svg" alt="" />
            <h6>Intraday and F&O trades</h6>
            <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>

        <div className='free'>
            <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
            <h6>Free direct MF</h6>
            <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
        </div>  
        <table className='hello'>
            <caption>Equity   &nbsp;&nbsp;&nbsp;&nbsp; Currency &nbsp;&nbsp;&nbsp;&nbsp;Commodity</caption>
            <tr>
                <th>     </th>
            <th>Equity delivery</th>	
            <th>Equity intraday</th>	
            <th>F&O - Futures</th>	
               <th> F&O - Options</th>
            </tr>

            <tr>
                <td>Brokerage</td>	
                <td>Zero Brokerage</td>	
                <td>0.03% or Rs. 20/executed order whichever is lower</td>	
                <td>0.03% or Rs. 20/executed order whichever is lower</td>	
                <td>Flat Rs. 20 per executed order</td>
            </tr>
            <tr>
                <td>STT/CTT</td>	
                <td>0.1% on buy & sell</td>
                <td>0.025% on the sell side</td>	
                <td>0.05% on the sell side</td>	
                <td><ul><li>0.15% of  the intrinsic value on options that are bought and exercised</li>
                <li>0.15% on sell side (on premium)</li>
                </ul>
                </td>
            </tr>

            <tr>
                <td>Transaction <br />charges</td>	
                <td>NSE: 0.00307% <br />BSE: 0.00375% </td>	
                 <td>NSE: 0.00307% <br />BSE: 0.00375% </td>	
                 <td>NSE: 0.00183% <br />BSE: 0</td>	
                 <td>NSE: 0.03553% (on premium) <br />
                BSE: 0.0325% (on premium)</td>
            </tr>

            <tr>
                <td>GST	</td>
                 <td>  18% on (brokerage + SEBI charges + transaction charges)</td>	
                   <td> 18% on (brokerage + SEBI charges + transaction charges)	</td>
                   <td> 18% on (brokerage + SEBI charges + transaction charges)	</td>
                    <td>18% on (brokerage + SEBI charges + transaction charges)</td>
            </tr>

            <tr>
                <td>SEBI charges</td>	
                <td>₹10 / crore</td>		
                <td>₹10 / crore</td>	
                <td>₹10 / crore</td>	
                <td>₹10 / crore</td>
            </tr>

            <tr>
                <td>Stamp charges</td>	
                <td>0.015% or ₹1500 / crore on buy side	</td>
                <td>0.003% or ₹300 / crore on buy side</td>
                	<td>0.002% or ₹200 / crore on buy side</td>	
                    <td>0.003% or ₹300 / crore on buy side </td>
            </tr>
        </table>
        <span>Calculate your costs upfront using our brokerage calculator</span>

        <table>
            <caption>Charges for account opening</caption>
            <tr className='row'>
                <th>Type of account</th>
                <th> Charges</th>
            </tr>

            <tr className='row'> 
                <td className='data'>Individual account</td>	
                  <td className='data'> free</td>
            </tr>

            <tr className='row'>
                <td className='data'>Minor account</td>	
                <td className='data'>free</td>
            </tr>

            <tr className='row'>
                <td className='data'>NRI account</td>	
                <td className='data'>₹ 500</td>
            </tr>

            <tr className='row'>
                <td className='data'>HUF account</td>
                <td className='data'>free (online) / ₹ 500 (offline)</td>
            </tr>

            <tr className='row'>
                <td className='data'>Partnership, LLP, and Corporate accounts (offline only)</td>
                <td className='data'>₹ 500</td>
            </tr>
        </table>

       <table>
        <caption>Demat AMC (Annual Maintenance Charge)</caption>
        <caption className='extra'>Free for first year*</caption>
        <caption className='small'>From second year onwards, for BSDA accounts:</caption>
        <tr>
            <th>Value of holdings</th>
            <th>AMC</th>
        </tr>
        <tr className='row'>
            <td className='data'>Up to ₹4 lakh	</td>
            <td className='data'>free</td>
        </tr>

        <tr className='row'>
            <td className='data'>₹4 lakh – ₹10 lakh	</td>
            <td className='data'>₹100 per year + 18% GST, charged quarterly</td>
        </tr>

        <tr className='row'>
            <td className='data'>Above ₹10 lakh</td>
            <td className='data'>	₹300 per year + 18% GST, charged quarterly</td>
        </tr>
         </table>
         <p className='learn'>For a non-BSDA account, AMC is ₹300 per year + 18% GST, regardless of holdings value, charged quarterly. <br /><br />

To learn more about BSDA, click here. To learn more about AMC, click here. <br /><br />

*Resident individual accounts only.</p>
        

       

        <table>
            <caption>Charges for optional value added services</caption>
            <tr>
            <th>Service	</th>
            <th>Billing Frequency</th>
            <th>Charges</th>
            </tr>

            <tr className='row'>
                <td className='data'>Tickertape		</td>
                <td className='data'>Monthly / Quarterly / Annual</td>
                <td className='data'>Free: 0 | Pro: 249/699/2399</td>
            </tr>

            <tr className='row'>
                <td className='data'>Smallcase	</td>
                <td className='data'>Per transaction</td>
                <td className='data'>Buy & Invest More: 100 | SIP: 10</td>
            </tr>

            <tr className='row'>
                <td className='data'>Kite Connect</td>
                <td className='data'>Monthly</td>
                <td className='data'>Connect: 500 | Personal: Free</td>
            </tr>

        </table>

        <h4 className='written'>Charges Explained</h4>
        <div className='explain'>
            <div className='this'>
               <p> Securities/Commodities transaction tax</p>

       <a>Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.</a><br /><br />
       <a>When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.</a><br /><br />

       <p>Transaction/Turnover Charges</p>

 <a>Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.</a><br /><br />

   <a>BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)</a><br /><br />

  <a>BSE has revised transaction charges in SS and ST groups to ₹1,00,000 per crore of gross turnover.</a><br /><br />

  <a>BSE has revised transaction charges for group A, B and other non exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate basis w.e.f. December 1, 2022.</a><br /><br />

  <a>BSE has revised transaction charges in M, MT, TS and MS groups to ₹275 per crore of gross turnover.</a><br /><br />

   <p>Call & trade</p>

  <a>Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.</a>

  <p>Stamp charges</p>

    <a>Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for transacting in instruments on the stock exchanges and depositories.</a>

   <p>NRI brokerage charges</p>
  <ul>
  <li>For a non-PIS account, 0.5% or ₹50 per executed order for equity and F&O (whichever is lower).</li>
   <li>For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
   <li>₹500 + GST as yearly account maintenance charges (AMC) charges.</li>
</ul>

  <p> Account with debit balance</p>
  <a>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</a>

   <p>Charges for Investor's Protection Fund Trust (IPFT) by NSE
<ul>
  <li>Equity and Futures - ₹0.01 per crore + GST of the traded value.</li>
  <li>Options - ₹0.01 per crore + GST traded value (premium value).</li>
  <li>Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2 per lakh + GST of premium for Options.</li>
</ul>
</p>

   <p>Margin Trading Facility (MTF)</p>
   <ul>
   <li>MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount. The interest is applied from T+1 day until the day MTF stocks are sold.</li>
   <li>MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.</li>
   <li>MTF pledge charge: ₹15 + GST per pledge and unpledge request per ISIN.</li>
</ul>
            </div>

        <div className='this'>
        <p>GST</p>
<a>Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)</a>

          <p>SEBI Charges</p>
       <a>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</a>

      <p> DP (Depository participant) charges</p>
      <a>₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.</a> <br /><br />
      <a>Female demat account holders (as first holder) will enjoy a discount of ₹0.25 per transaction on the CDSL fee.</a><br /> <br />
      <a>Debit transactions of mutual funds & bonds get an additional discount of ₹0.25 on the CDSL fee.</a> <br /><br />

      <p>Pledging charges</p>
    <a>₹30 + GST per pledge request per ISIN.</a>

     <p>AMC (Account maintenance charges)</p>

      <a>Free for the first year on all new resident individual accounts.</a><br /><br />
      <a>For BSDA demat account: Zero charges if the holding value is less than ₹4,00,000. To learn more about BSDA, Click here</a><br /><br />
      <a>For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly (90 days). To learn more about AMC, Click here</a><br /><br />

      <p>Corporate action order charges</p>
     <a>₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through Console.</a>

       <p>Off-market transfer charges</p>
        <a>₹25 per transaction.</a>

       <p>Physical CMR request</p>
       <a>First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.</a>

       <p>Payment gateway charges</p>
       <a>₹9 + GST (Not levied on transfers done via UPI)</a>

       <p> Delayed Payment Charges</p>
       <a>Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account. Learn more.</a>

      <p> Trading using 3-in-1 account with block functionality</p>
<ul>
<li>Delivery & MTF Brokerage: 0.5% per executed order.</li>
<li>Intraday Brokerage: 0.05% per executed order.</li>
</ul>
            </div>
        </div>
      <Content4/>
    </>
  )
}

export default Price
   