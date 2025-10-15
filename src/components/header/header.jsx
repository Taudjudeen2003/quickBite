import React from "react";
import { Link } from "react-router-dom";
import "./header.css";
import RightArrow from "../../assets/Icons/right-arrow-icon.png";
import DownArrow from "../../assets/Icons/down-arrow.png";
import TwinkleStar from "../../assets/Icons/twinkle-star-icon.png";

const Header = () => {
  return (
    <header>
      <div className="header">
        <div className="header-contents">
          <button className="header-first-btn"><img src={TwinkleStar} alt="Star icon" />Delivering happiness in 35 minutes</button>
          <h2>
            <span>Food Delivered</span> <br /> At Lightning Speed
          </h2>
          <p>Order from your favorite restaurants and get your food delivered hot and fresh in under 35 minutes</p>
          <div className="header-btns">
            <Link to="/menu" className="header-btns-link"><button className="order-now">Order Now <img src={RightArrow} alt="Arrow icon" /></button></Link>
            <button className="view-restaurant">View Restaurants</button>
          </div>
          <img src={DownArrow} alt="Down arrow icon" className="bouncing-arrow"/>
        </div>
      </div>
    </header>
  );
};

export default Header;
