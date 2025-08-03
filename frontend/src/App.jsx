import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import Products from './pages/Product'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import PlaceOrders from './pages/PlaceOrder'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import SearchBar from './Components/Searchbar'
import { ToastContainer, toast } from 'react-toastify';
const App = () => {
  return (
    <div className='px-4 sm:px[vw] md:px[7vw] lg:px-[9vw]'>
      <ToastContainer/>
    <Navbar/>
    <SearchBar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/collection' element={<Collection/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/product/:productId' element={<Products/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/orders' element={<Orders/>}/>
        <Route path='/place-order' element={<PlaceOrders/>}/>

      

      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App
