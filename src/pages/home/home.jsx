import React from 'react'
import './home.css'
import Header from '../../components/header/header'
import FoodMenu from '../../components/foodMenu/foodMenu'
import AppDownload from '../../components/appDownload/appDownload'

const Home = () => {
  return (
    <div>
      <Header />
      <FoodMenu />
      <AppDownload />
    </div>
  )
}

export default Home
