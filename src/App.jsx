
import './App.css'
import Card from './components/Card'

import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { useState } from 'react'
import Checkout from './components/Checkout'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
function App() {
  const [cart,setCart] =useState([]);

  return (
    <div style={{ fontFamily: '"Times New Roman", serif' }}>
     
    <BrowserRouter>
    <Header cart={cart}/>
    <Routes>
     <Route path='/' element={<Hero cart={cart} setCart={setCart}/>} >
    </Route> 
    <Route path='/checkout' element={<Checkout cart={cart} setCart={setCart}/>} ></Route>
    </Routes>
    
    </BrowserRouter>
    
    </div>
  )
}


export default App
