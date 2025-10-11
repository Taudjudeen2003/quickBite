import React, { useState, useEffect } from 'react'
import './login.css'
import emailIcon from '../../assets/Icons/email-icon.png'
import passwordIcon from '../../assets/Icons/password-icon.png'
import userIcon from '../../assets/Icons/user.png'
import userIconImg from '../../assets/Icons/user-icon.png'
import riderIconImg from '../../assets/Icons/rider-icon.png'
import storeIconImg from '../../assets/Icons/store-icon.png'

const LoginPopUp = ({ setShowLogin, isRegister, userType, setIsRegister }) => {

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    location: ""
  });

  useEffect(() => {
    // Reset form data when switching between login and register
    setData({
      name: "",
      email: "",
      password: "",
      location: ""
    });
  }, [isRegister]);

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  };

  const onLogin = (event) => {
    event.preventDefault();
    console.log("Login data", data);
    // Handle login logic here
  };

  const onRegister = (event) => {
    event.preventDefault();
    console.log("Register data", data);
    // Handle register logic here
  };

  const iconSrc = userType === 'Customer' ? userIconImg : userType === 'Rider' ? riderIconImg : storeIconImg;

  return (
    <div className='login-popup'>
      <form onSubmit={isRegister ? onRegister : onLogin} className="login-popup-container">
        <img src={iconSrc} alt={`${userType} icon`} className="user-type-icon" />
        <div className="login-popup-title">
          <h2>
            {isRegister
              ? `${userType} Register`
              : userType === "Customer"
              ? "Welcome Back"
              : `${userType} Login`}
            {!isRegister && (
              <p className="login-subtitle">
                {userType === "Customer"
                  ? "Sign in to order your favorite food"
                  : "Access your delivery dashboard"}
              </p>
            )}
            {isRegister && (
              <p className="login-subtitle">
                {userType === "Customer"
                  ? "Signup to order your favourite food"
                  : userType === "Rider"
                  ? "Signup to access the delivery dashboard"
                  : "Signup to access the restaurant dashboard"}
              </p>
            )}
          </h2>
          <button type="button" onClick={() => setShowLogin(false)} className="close-btn">×</button>
        </div>
        <div className="login-popup-inputs">
          {isRegister && (
            <>
              <label htmlFor="name">Username</label>
              <div className={`input-container ${isRegister ? '' : 'hidden'}`}>
                <img src={userIcon} alt="user" />
                <input id="name" name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='Your name' required />
              </div>
            </>
          )}
          <label htmlFor="email">Email</label>
          <div className="input-container">
            <img src={emailIcon} alt="email" />
            <input id="email" name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Your email' required />
          </div>
          <label htmlFor="password">Password</label>
          <div className="input-container">
            <img src={passwordIcon} alt="password" />
            <input id="password" name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='Password' required />
          </div>
          {isRegister && (
            <>
              <label htmlFor="location">Location</label>
              <div className="input-container">
                <img src={userIcon} alt="location" />
                <input
                  id="location"
                  name='location'
                  value={data.location}
                  type="text"
                  placeholder='Click to select your location'
                  readOnly
                  onClick={() => window.open('https://www.google.com/maps', '_blank')}
                />
              </div>
            </>
          )}
        </div>
        <button type="submit">{isRegister ? "Sign Up" : "Login"}</button>
        <div className="login-popup-condition">
          <div className="remember-me">
            <input type="checkbox" required />
            <p>Remember me</p>
          </div>
          <span className="forgot-password">Forgot Password?</span>
        </div>
        <p className="switch-mode">
          {isRegister
            ? "Already have an account?"
            : userType === "Customer"
            ? "New to QuickBite"
            : userType === "Rider"
            ? "Want to Become a Rider?"
            : "Don't have an account?"}
          <span onClick={() => setIsRegister(!isRegister)} className="switch-link">
          {isRegister ? "Login" : "Register"} here
          </span>
        </p>
      </form>
    </div>
  )
}

export default LoginPopUp
