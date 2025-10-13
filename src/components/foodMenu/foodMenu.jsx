import React from 'react';
import './foodMenu.css';
import * as foodImages from '../../assets/assets';

const FoodMenu = () => {
  const foods = [
    { image: foodImages.assortedIndomie, name: 'Assorted Indomie', location: 'Sagnarigu, Ghana' },
    { image: foodImages.banku1, name: 'Banku 1', location: 'Accra, Ghana' },
    { image: foodImages.bankuAndTilapia, name: 'Banku And Tilapia', location: 'Sagnarigu, Ghana' },
    { image: foodImages.banku, name: 'Banku', location: 'Accra, Ghana' },
    { image: foodImages.coconutRice, name: 'Coconut Rice', location: 'Kukou, Ghana' },
    { image: foodImages.friedRice, name: 'Fried Rice', location: 'Vittin, Ghana' },
    { image: foodImages.friedYam, name: 'Fried Yam', location: 'Changli, Ghana' },
    { image: foodImages.friedRice2, name: 'Fried Rice 2', location: 'Accra, Ghana' },
    { image: foodImages.fufu, name: 'Fufu', location: 'Abaabuu, Ghana' },
    { image: foodImages.images, name: 'Images', location: 'Sakasaka, Ghana' },
    { image: foodImages.indomie, name: 'Indomie', location: 'Vittin, Ghana' },
    { image: foodImages.jollof1, name: 'Jollof 1', location: 'Gumani, Ghana' },
    { image: foodImages.jollof2, name: 'Jollof 2', location: 'Nohani, Ghana' },
    { image: foodImages.jollof3, name: 'Jollof 3', location: 'Bilpela, Ghana' },
    { image: foodImages.jollof4, name: 'Jollof 4', location: 'Gumani, Ghana' },
    { image: foodImages.jollof6, name: 'Jollof 6', location: 'Sakasaka, Ghana' },
    { image: foodImages.riceBalls, name: 'Rice Balls', location: 'Kalariga, Ghana' },
    { image: foodImages.spaghetti1, name: 'Spaghetti 1', location: 'Lamashegu, Ghana' },
    { image: foodImages.spaghetti2, name: 'Spaghetti 2', location: 'Sabongida, Ghana' },
    { image: foodImages.spaghetti, name: 'Spaghetti', location: 'Target, Ghana' },
    { image: foodImages.waakye1, name: 'Waakye 1', location: 'Town, Ghana' },
    { image: foodImages.waakye2, name: 'Waakye 2', location: 'Zogbeli, Ghana' },
    { image: foodImages.waakye, name: 'Waakye', location: 'Town, Ghana' },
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
