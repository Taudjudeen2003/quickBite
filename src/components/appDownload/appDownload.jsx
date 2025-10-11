import React from 'react'
import './appDownload.css'
import playstoreIcon from '../../assets/Icons/playstore-icon.png'
import appstoreIcon from '../../assets/Icons/appstore-icon.png'

const AppDownload = () => {
  return (
    <div className='app-download'>
      <h2>Ready to Order</h2>
      <p>Join thousands of satisfied customers and experience the fastest food delivery in your city</p>
      <div className="download-btns">
        <img src={playstoreIcon} alt="Play Store" />
        <img src={appstoreIcon} alt="App Store" />
      </div>
    </div>
  )
}

export default AppDownload
