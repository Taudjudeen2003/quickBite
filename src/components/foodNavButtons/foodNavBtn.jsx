import React, { useContext } from 'react';
import './foodNavBtn.css'
import { StoreContext } from '../../context/StoreContext';

const FoodNavBtn = () => {
  const { filterCategory, setFilterCategory } = useContext(StoreContext);

  const categories = ['All', 'Plain Rice', 'Jollof', 'Waakye', 'Noodles', 'Banku', 'Fufu'];

  return (
    <div className='foodNav'>
      <h2>Popular Restaurant's Foods</h2>
      <p>Order from top-rated restaurants near you</p>
      <ul className='foodNavBtns'>
        {categories.map(category => (
          <li
            key={category}
            className={filterCategory === category ? 'active' : ''}
            onClick={() => setFilterCategory(category)}
          >
            {category}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FoodNavBtn;
