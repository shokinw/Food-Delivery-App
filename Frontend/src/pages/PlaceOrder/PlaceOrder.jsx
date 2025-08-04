import React, { useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'

const Placeorder = () => {
  const { cartItems, food_list } = useContext(StoreContext);
  // Calculate cart total
  const cartTotal = food_list.reduce((sum, item) => sum + (cartItems[item._id] || 0) * item.price, 0);
  return (
    <form className="place-order">
      <div className="place-order-left">
        <p className="title"> Delivery Information</p>
        <div className="multi-fields">
          <input type="text" placeholder='First name' />
          <input type="text" placeholder='Last name' />
        </div>
        <input type="email" placeholder='Email address' />
        <input type="text" placeholder='Street' />
        <div className="multi-fields">
          <input type="text" placeholder='City' />
          <input type="text" placeholder='State' />
        </div>
        <div className="multi-fields">
          <input type="text" placeholder='Zip Code' />
          <input type="text" placeholder='Country' />
        </div>
      </div>
      <div className="place-order-right">
        <div className="cart-summary">
          <div className="cart-total">Total: <span>₹{cartTotal}</span></div>
          <button type="submit" className="checkout-btn">Proceed to Payment</button>
        </div>
      </div>
    </form>
  )
}

export default Placeorder