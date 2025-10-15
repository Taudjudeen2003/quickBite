import React, { useContext } from 'react'
import './cart.css'
import { StoreContext } from '../../context/StoreContext'
import closeIcon from '../../assets/Icons/close-icon.png'

const Cart = () => {
  const { cartItems, menuData, removeFromCart, getTotalCartAmount } = useContext(StoreContext);

  const getCartItems = () => {
    let cartData = [];
    menuData.forEach(restaurant => {
      restaurant.foods.forEach(food => {
        if (cartItems[food.id] > 0) {
          cartData.push({ ...food, quantity: cartItems[food.id], restaurant: restaurant.restaurant });
        }
      });
    });
    return cartData;
  };

  const cartItemsList = getCartItems();

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItemsList.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-table">
            <div className="cart-header">
              <div>Image</div>
              <div>Name</div>
              <div>Price</div>
              <div>Quantity</div>
              <div>Restaurant</div>
              <div>Total</div>
              <div>Action</div>
            </div>
            {cartItemsList.map((item) => (
              <div key={item.id} className="cart-row">
                <div className="cart-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-name">{item.name}</div>
                <div className="cart-price">GH₵ {item.price}</div>
                <div className="cart-quantity">{item.quantity}</div>
                <div className="cart-restaurant">{item.restaurant}</div>
                <div className="cart-total">GH₵ {item.price * item.quantity}</div>
                <div className="cart-action">
                  <img src={closeIcon} alt="Remove" onClick={() => removeFromCart(item.id)} />
                </div>
              </div>
            ))}
          </div>

          <div className="cart-totals">
            <h3>Cart Totals</h3>
            <div className="totals-row">
              <span>Subtotal</span>
              <span>GH₵ {getTotalCartAmount()}</span>
            </div>
            <div className="totals-row">
              <span>Delivery Fee</span>
              <span>GH₵ 5.00</span>
            </div>
           
            <div className="totals-row total">
              <span>Grand Total</span>
              <span>GH₵ {getTotalCartAmount() + 5}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  )
}
export default Cart
