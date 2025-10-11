import React from 'react';
import './foodMenu.css';
import * as foodImages from '../../assets/assets';

const FoodMenu = () => {
  const foods = [
    { image: foodImages.assortedIndomie, name: 'Assorted Indomie', location: 'Accra, Ghana' },
    { image: foodImages.backgroundImage, name: 'Background Image', location: 'Accra, Ghana' },
    { image: foodImages.banku1, name: 'Banku 1', location: 'Accra, Ghana' },
    { image: foodImages.bankuAndTilapia, name: 'Banku And Tilapia', location: 'Accra, Ghana' },
    { image: foodImages.banku, name: 'Banku', location: 'Accra, Ghana' },
    { image: foodImages.coconutRice, name: 'Coconut Rice', location: 'Accra, Ghana' },
    { image: foodImages.friedRice, name: 'Fried Rice', location: 'Accra, Ghana' },
    { image: foodImages.friedYam, name: 'Fried Yam', location: 'Accra, Ghana' },
    { image: foodImages.friedRice2, name: 'Fried Rice 2', location: 'Accra, Ghana' },
    { image: foodImages.fufu, name: 'Fufu', location: 'Accra, Ghana' },
    { image: foodImages.images, name: 'Images', location: 'Accra, Ghana' },
    { image: foodImages.indomie, name: 'Indomie', location: 'Accra, Ghana' },
    { image: foodImages.jollof1, name: 'Jollof 1', location: 'Accra, Ghana' },
    { image: foodImages.jollof2, name: 'Jollof 2', location: 'Accra, Ghana' },
    { image: foodImages.jollof3, name: 'Jollof 3', location: 'Accra, Ghana' },
    { image: foodImages.jollof4, name: 'Jollof 4', location: 'Accra, Ghana' },
    { image: foodImages.jollof6, name: 'Jollof 6', location: 'Accra, Ghana' },
    { image: foodImages.reactSvg, name: 'React Svg', location: 'Accra, Ghana' },
    { image: foodImages.riceBalls, name: 'Rice Balls', location: 'Accra, Ghana' },
    { image: foodImages.spaghetti1, name: 'Spaghetti 1', location: 'Accra, Ghana' },
    { image: foodImages.spaghetti2, name: 'Spaghetti 2', location: 'Accra, Ghana' },
    { image: foodImages.spaghetti, name: 'Spaghetti', location: 'Accra, Ghana' },
    { image: foodImages.waakye1, name: 'Waakye 1', location: 'Accra, Ghana' },
    { image: foodImages.waakye2, name: 'Waakye 2', location: 'Accra, Ghana' },
    { image: foodImages.waakye, name: 'Waakye', location: 'Accra, Ghana' },
  ];

  return (
    <div className="food-menu">
      {foods.map((food, index) => (
        <div key={index} className="food-card">
          <img src={food.image} alt={food.name} />
          <h3>{food.name}</h3>
          <p>{food.location}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default FoodMenu;
