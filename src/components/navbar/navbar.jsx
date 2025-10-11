import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';
import StoreIcon from '../../assets/Icons/store-icon.png';
import riderIcon from '../../assets/Icons/rider-icon.png';
import userIcon from '../../assets/Icons/user-icon.png';


const DROPDOWN_ITEMS = [
  'Restaurant/Store',
  'Rider',
  'Customer',
];

const Navbar = ({setShowLogin, setIsRegister, setUserType}) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRefs = {
    Register: useRef(null),
    Login: useRef(null),
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        openDropdown &&
        dropdownRefs[openDropdown] &&
        !dropdownRefs[openDropdown].current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown]);

  const handleDropdownClick = (type) => {
    setOpenDropdown((prev) => (prev === type ? null : type));
  };

  return (
    <div className='navbar'>
      <Link to="/" className='logo'>QuickBite.</Link>
      <ul className='nav-links'>
        <li><Link to="/" className='tabs'>Home</Link></li>
        <li><Link to="/about" className='tabs'>About</Link></li>
        <li><Link to="/menu" className='tabs'>Menu</Link></li>
        <li
          className={`dropdown-btn${openDropdown === 'Register' ? ' active' : ''}`}
          ref={dropdownRefs.Register}
          onClick={() => handleDropdownClick('Register')}
          tabIndex={0}
        >
          Register
          {openDropdown === 'Register' && (
            <ul className='dropdown-menu'>
              {DROPDOWN_ITEMS.map((item) => (
                <li key={item} onClick={() => { setShowLogin(true); setIsRegister(true); setUserType(item); setOpenDropdown(null); }}>
                  {item === 'Restaurant/Store' && (
                    <img src={StoreIcon} alt="store" className="dropdown-icon" />
                  )}
                  {item === 'Rider' && (
                    <img src={riderIcon} alt="rider" className="dropdown-icon" />
                  )}
                  {item === 'Customer' && (
                    <img src={userIcon} alt="User" className="dropdown-icon" />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          )}
        </li>
        <li
          className={`dropdown-btn${openDropdown === 'Login' ? ' active' : ''}`}
          ref={dropdownRefs.Login}
          onClick={() => handleDropdownClick('Login')}
          tabIndex={0}
        >
          Login
          {openDropdown === 'Login' && (
            <ul className='dropdown-menu'>
              {DROPDOWN_ITEMS.map((item) => (
                <li key={item} onClick={() => { setShowLogin(true); setIsRegister(false); setUserType(item); setOpenDropdown(null); }}>
                  {item === 'Restaurant/Store' && (
                    <img src={StoreIcon} alt="store" className="dropdown-icon" />
                  )}
                  {item === 'Rider' && (
                    <img src={riderIcon} alt="rider" className="dropdown-icon" />
                  )}
                  {item === 'Customer' && (
                    <img src={userIcon} alt="User" className="dropdown-icon" />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          )}
        </li>
      </ul>
      <button className='order-button'>Order Now</button>
    </div>
  );
}


export default Navbar
