import React from 'react'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Landingpage from './component/Landingpage'
import  About from './component/About'
import  Signup from './component/Signup'
import Product from './component/Poduct'
import Price from './component/Price'
import Support from './component/Support'


const App = () => {
  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Landingpage/>}/>
        <Route path='/about'element={<About/>}/>
        <Route path='/signup'element={<Signup/>}/>
        <Route path='/product'element={<Product/>}/>
        <Route path='/price'element={<Price/>}/>
         <Route path='/support'element={<Support/>}/>

      </Routes>
    </Router>
    </>
  )
}

export default App
