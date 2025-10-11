import React from 'react'
import './footer.css'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <Link to='/' className='logo'>
                    QuickBite.
                </Link>
                <p>The fastest food delivery services to your city. Order from your favorite restaurants and get your food delivered in under 35 minutes.</p>
                <ul className='footer-social-icons'>
                    <li>F</li>
                    <li>T</li>
                    <li>I</li>
                    <li>L</li>
                </ul>

            </div>
            <div className="footer-content-center">
                <h2 className='footer-header'>Company</h2>
                <ul>
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='/about'>About Us</Link></li>
                    <li><Link to='/press'>Press</Link></li>
                    <li><Link to='/blog'>Blog</Link></li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2 className='footer-header'>Support</h2>
                <ul>
                    <li>Help Center</li>
                    <li>Contact Us</li>
                    <li>Privacy Policy</li>
                    <li>Terms of Service</li>
                </ul>
            </div>
            
        </div>
      <hr />
            <p className='footer-copyright'>Copyright 2025 © QuickBite.com - All Rights Reserved.</p>
    </div>
  )
}

export default Footer
