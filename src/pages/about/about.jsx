import React from 'react'
import './about.css'
import TwinkleStar from "../../assets/Icons/twinkle-star-icon.png";
import Star from "../../assets/Icons/star-icon.png";
import Inflation from "../../assets/Icons/inflation-icon.png";
import Users from "../../assets/Icons/users-icon.png";
import BlueLocation from "../../assets/Icons/blue-location-icon.png";


const About = () => {
  return (
    <div className='about'>
      <div className="about-contents">
        <button><img src={TwinkleStar} alt="Stat" />Our Story</button>
        <h2><span>Revolutionalizing</span><br /> Food Delivery</h2>
        <p>We're on a mission to connect communities through food, delivery not just meals but moments of joy, one order at a time. Founded in 2025, QuickBite has grown from a simple idea to a platform that serves thousands of customers daily.</p>
      </div>
      
    </div>
  )
}

export default About
