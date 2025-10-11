import React from 'react';
import './foodNavBtn.css'

const FoodNavBtn = () => {
  return (
    <div className='foodNav'>
      <h2>Popular Restaurant's Foods</h2>
      <p>Order from top-rated restaurants near you</p>
      <ul className='foodNavBtns'>
        <li>All</li>
        <li>Plain Rice</li>
        <li>Jollof</li>
        <li>Waakye</li>
        <li>Noodles</li>
        <li>Banku</li>
        <li>Fufu</li>
      </ul>
    </div>
  );
}

export default FoodNavBtn;