import React, { useState } from 'react'
import Navbar from './components/navbar/navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/home'
import Cart from './pages/cart/cart'
import About from './pages/about/about'
import Restaurant from './pages/restaurant/restaurant'
import Rider from './pages/rider/rider'
import LoginPopUp from './components/loginPopUp/login'
import Footer from './components/Footer/footer'
import StoreContextProvider from './context/StoreContext'

const App = () => {

  const [showLogin, setShowLogin] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [userType, setUserType] = useState('');

  return (
    <StoreContextProvider>
      {showLogin?<LoginPopUp setShowLogin={setShowLogin} isRegister={isRegister} userType={userType} setIsRegister={setIsRegister}/>:<></>}
      <div className='app'>
        <Navbar setShowLogin={setShowLogin} setIsRegister={setIsRegister} setUserType={setUserType}/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/about' element={<About />} />
          <Route path='/restaurant' element={<Restaurant />} />
          <Route path='/rider' element={<Rider />} />
        </Routes>
      </div>
      
    </StoreContextProvider>
  )
}

export default App
