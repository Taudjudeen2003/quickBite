import React, { useState, useRef, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navbar.css';
import StoreIcon from '../../assets/Icons/store-icon.png';
import riderIcon from '../../assets/Icons/rider-icon.png';
import userIcon from '../../assets/Icons/user-icon.png';
import CartIcon from '../../assets/Icons/cart-icon.png';
import SearchIcon from '../../assets/Icons/search-icon.png';
import menuIcon from '../../assets/Icons/menu-icon.png';
import closeIcon from '../../assets/Icons/close-icon.png';
import { StoreContext } from '../../context/StoreContext';


const DROPDOWN_ITEMS = [
  'Restaurant/Store',
  'Rider',
  'Customer',
];

const Navbar = ({setShowLogin, setIsRegister, setUserType}) => {
  const { cartItems } = useContext(StoreContext);
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRefs = {
    Register: useRef(null),
    Login: useRef(null),
  };
  const searchRef = useRef(null);

  const uniqueItemsCount = Object.keys(cartItems).filter(id => cartItems[id] > 0).length;

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        openDropdown &&
        dropdownRefs[openDropdown] &&
        !dropdownRefs[openDropdown].current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
      if (
        showSearch &&
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSearch(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown, showSearch]);

  const handleDropdownClick = (type) => {
    setOpenDropdown((prev) => (prev === type ? null : type));
  };

  const handleSearchClick = () => {
    setShowSearch(!showSearch);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className='navbar'>
      <Link to="/" className='logo'>QuickBite.</Link>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <li><Link to="/" className={`tabs ${location.pathname === '/' ? 'active' : ''}`}>Home</Link></li>
        <li><Link to="/about" className={`tabs ${location.pathname === '/about' ? 'active' : ''}`}>About</Link></li>
        <li><Link to="/menu" className={`tabs ${location.pathname === '/menu' ? 'active' : ''}`}>Menu</Link></li>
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
      <div className='nav-left' ref={searchRef}>
        <img className={`search-icon ${showSearch ? 'active' : ''}`} src={SearchIcon} alt="Search" onClick={handleSearchClick} />
        <input type="text" placeholder="Search..." className={`search-input ${showSearch ? 'visible' : 'hidden'}`} />
        <Link to="/cart" className="cart-container">
          <img className="cart-icon" src={CartIcon} alt="Cart Icon" />
          <span className="cart-counter">{uniqueItemsCount}</span>
        </Link>
      </div>
      <img src={menuOpen ? closeIcon : menuIcon} alt={menuOpen ? "Close Icon" : "Menu Icon"} className={`menu-icon ${menuOpen ? 'close' : ''}`} onClick={toggleMenu} />
    </div>
  );
}


export default Navbar
