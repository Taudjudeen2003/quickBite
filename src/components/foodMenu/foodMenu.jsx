import React, { useContext } from 'react';
import './foodMenu.css';
import { StoreContext } from '../../context/StoreContext';

const FoodMenu = () => {
  const { menuData, filterCategory, addToCart, removeFromCart, cartItems } = useContext(StoreContext);

  const filteredFoods = menuData.flatMap(restaurant =>
    restaurant.foods.filter(food =>
      filterCategory === 'All' || food.category === filterCategory
    ).map(food => ({ ...food, restaurant: restaurant.restaurant }))
  );

  return (
    <div className="food-menu">
      {filteredFoods.map((food, index) => {
        const quantity = cartItems[food.id] || 0;
        return (
          <div key={food.id} className="food-card" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="image-container">
              <img src={food.image} alt={food.name} />
              {quantity === 0 ? (
                <button className="add-btn" onClick={() => addToCart(food.id)}>+</button>
              ) : (
                <div className="quantity-controls">
                  <button className="decrement-btn" onClick={() => removeFromCart(food.id)}>-</button>
                  <span className="quantity">{quantity}</span>
                  <button className="increment-btn" onClick={() => addToCart(food.id)}>+</button>
                </div>
              )}
            </div>
            <h3>{food.name}</h3>
            <p className="restaurant">{food.restaurant}</p>
            <p className="price">GH₵ {food.price}</p>
            <p className="location">{food.location}</p>
          </div>
        );
      })}
    </div>
  );
};

export default FoodMenu;
