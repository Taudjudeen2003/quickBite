import React, { useEffect, useRef } from 'react'
import './about.css'
import TwinkleStar from "../../assets/Icons/twinkle-star-icon.png";
import Star from "../../assets/Icons/star-icon.png";
import Inflation from "../../assets/Icons/inflation-icon.png";
import User from "../../assets/Icons/user.png";
import BlueLocation from "../../assets/Icons/blue-location-icon.png";
import Vision from "../../assets/Icons/vision-icon.png";
import Lightning from "../../assets/Icons/lightning-icon.png";
import Heart from "../../assets/Icons/heart-icon.png";
import Protection from "../../assets/Icons/shield-icon.png";
import Users from "../../assets/Icons/users-icon.png";
import Footer from '../../components/Footer/footer';
import { Link } from 'react-router-dom';


const About = () => {
  const aboutCardsRef = useRef(null);
  const missionVisionRef = useRef(null);
  const ourValuesRef = useRef(null);
  const teamContentsRef = useRef(null);
  const partnershipRef = useRef(null);
  const storyRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    if (aboutCardsRef.current) observer.observe(aboutCardsRef.current);
    if (missionVisionRef.current) observer.observe(missionVisionRef.current);
    if (ourValuesRef.current) observer.observe(ourValuesRef.current);
    if (teamContentsRef.current) observer.observe(teamContentsRef.current);
    if (partnershipRef.current) observer.observe(partnershipRef.current);

    // For story button animation on page load
    if (storyRef.current) {
      storyRef.current.classList.add('animate');
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className='about'>
      <div className="about-contents">
        <button ref={storyRef} className='story'><img src={TwinkleStar} alt="Stat" />Our Story</button>
        <h2 className='about-header'><span>Revolutionalizing</span><br /> Food Delivery</h2>
        <p className='about-contents-text'>We're on a mission to connect communities through food, delivery not just meals but moments of joy, one order at a time. Founded in 2025, QuickBite has grown from a simple idea to a platform that serves thousands of customers daily.</p>
        <div ref={aboutCardsRef} className="about-cards">
          <div className="cards card1">
            <img src={Inflation} alt="Inflation Icon" />
            <h3>1M+</h3>
            <p>Deliveries Completed</p>
          </div>
          <div className="cards card2">
            <img src={User} alt="Users Icon" />
            <h3>50K+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="cards card3">
            <img src={BlueLocation} alt="Blue Location Icon" />
            <h3>2.5K</h3>
            <p>Restaurant Partners</p>
          </div>
          <div className="cards card4">
            <img src={Star} alt="Star Icon" />
            <h3>4.9</h3>
            <p>Average Rating</p>
          </div>
        </div>

        <div ref={missionVisionRef} className='mission-vision-contents'>
          <div className='mission-content'>
            <h4>Our Mission</h4>
            <p className='firstText'>To Make delicious food accessible to everyone, everywhere in Ghana, while supporting local business and creating opportunities for our community riders.</p>
            <p className='secondText'>We believe that great food brings people together, and technology should make those connections easier, faster, and more meaningful. Every order placed through QuickBite supports local restaurants, provides income for our riders, and bring joy to our customers.</p>
            <button><Link to="/menu" className='btn-link'>Start Ordering</Link></button>
          </div>

          <div className='vision-content'>
            <img src={Vision} alt="Vision Logo" />
            <h4>Vision 2025</h4>
            <ul>
              <li>Expand to 50+ cities nationwide</li>
              <li>Partner with 10,000+ local restaurants</li>
              <li>Achieve carbon-neutral deliveries</li>
              <li>Launch grocery delivery service</li>
            </ul>
          </div>
        </div>

        <div ref={ourValuesRef} className='our-values'>
          <div className='our-values-container'>
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className='our-values-cards'>
            <div className='card value-card1'>
              <img src={Lightning} alt="Lightening Icon" />
              <h3>Speed & Efficiency</h3>
              <p>We deliver your favourite meals in under 30 minutes, ensuring hot and fresh food every time.</p>
            </div>
            <div className='card value-card2'>
              <img src={Heart} alt="Heart Icon" />
              <h3>Customer First</h3>
              <p>Every decision we make is centered around creating the best possible experience for our customers.</p>
            </div>
            <div className='card value-card3'>
              <img src={Protection} alt="Protection Icon" />
              <h3>Trust & Safety</h3>
              <p>We maintain the highest standards of food safety and secure transactions for peace of mind.</p>
            </div>
            <div className='card value-card4'>
              <img src={Users} alt="Users Icon" />
              <h3>Community Impact</h3>
              <p>Supporting local restaurants and provide flexible earning opportunities for our riders.</p>
            </div>
          </div>
        </div>

        <div ref={teamContentsRef} className='team-contents'>
          <div className='team-contents-header'>
            <h2>Meet Our Team</h2>
            <p>The passionate people behind QuickBite</p>
          </div>
          <div className='personel-info'>
            <div>
              <img src={Vision} alt="CEO & Co-Founder" />
              <h1>Abdullai Taqiudeen</h1>
              <h3>CEO & Co-Founder</h3>
              <p>Engineering leader who built scalable scalable systems at major companies.</p>
            </div>
            <div>
              <img src={Heart} alt="Project Manager" />
              <h1>Yussif Mohammed Rabiu</h1>
              <h3>Project Manager</h3>
              <p>Tech Executive with 15+ years in logistics and marketplace platforms.</p>
            </div>
            <div>
              <img src={Protection} alt="Head of Operations" />
              <h1>Abubakari M. Taudjudeen</h1>
              <h3>Head of Operations</h3>
              <p>Operations expert focused on optimizing delivery routes and restaurant partnership.</p>
            </div>
          </div>
        </div>

        <div ref={partnershipRef} className='partnership'>
          <h1>Join Our Story</h1>
          <p>Whether you're a customer, restaurant partner, or rider, you're part of the QuickBite family. Let's build the future of delivery together.</p>
          <div className='btns'>
            <button className='btn order'><Link to="/menu" className='btn-link1'>Order Now</Link></button>
            <button className='btn partner'><Link to="" className='btn-link2'>Partner With Us</Link></button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default About
