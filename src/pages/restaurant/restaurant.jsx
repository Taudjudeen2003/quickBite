import React, { useState, useContext } from 'react'
import './restaurant.css'
import { StoreContext } from '../../context/StoreContext'

const Restaurant = () => {
  const { addMenuItem } = useContext(StoreContext);
  const [formData, setFormData] = useState({
    restaurantName: '',
    itemName: '',
    category: '',
    price: '',
    description: '',
    location: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      name: formData.itemName,
      category: formData.category,
      price: parseFloat(formData.price),
      description: formData.description,
      location: formData.location,
      image: '' // Placeholder, could add image upload later
    };
    addMenuItem(formData.restaurantName, newItem);
    setFormData({
      restaurantName: '',
      itemName: '',
      category: '',
      price: '',
      description: '',
      location: ''
    });
    alert('Menu item added successfully!');
  };

  return (
    <div className="restaurant">
      <h2>Restaurant Registration & Menu Management</h2>
      <form onSubmit={handleSubmit} className="restaurant-form">
        <div className="form-group">
          <label>Restaurant Name:</label>
          <input
            type="text"
            name="restaurantName"
            value={formData.restaurantName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Item Name:</label>
          <input
            type="text"
            name="itemName"
            value={formData.itemName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Category:</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Plain Rice">Plain Rice</option>
            <option value="Jollof">Jollof</option>
            <option value="Waakye">Waakye</option>
            <option value="Noodles">Noodles</option>
            <option value="Banku">Banku</option>
            <option value="Fufu">Fufu</option>
          </select>
        </div>
        <div className="form-group">
          <label>Price (GH₵):</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Location:</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Add Menu Item</button>
      </form>
    </div>
  )
};

export default Restaurant
