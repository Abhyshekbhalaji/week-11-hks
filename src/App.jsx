
import './App.css'
import Card from './components/Card'
import {Provider} from 'react-redux';
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { useState } from 'react'
import Checkout from './components/Checkout'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import store from './store/store';
function App() {
  const [cart,setCart] =useState([]);

  return (
    <Provider store={store}>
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
    </Provider>
    
  )
}


export default App
