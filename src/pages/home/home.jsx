import React from 'react'
import './home.css'
import Header from '../../components/header/header'
import FoodMenu from '../../components/foodMenu/foodMenu'
import AppDownload from '../../components/appDownload/appDownload'
import FoodNavBtn from '../../components/foodNavButtons/foodNavBtn'

const Home = () => {
  return (
    <div>
      <Header />
      <FoodNavBtn />
      <FoodMenu />
      <AppDownload />
    </div>
  )
}

export default Home
