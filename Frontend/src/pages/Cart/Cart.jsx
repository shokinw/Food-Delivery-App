import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const {cartItems, food_list, removeFromCart} = useContext(StoreContext);
  const navigate = useNavigate();

  // Get items in cart
  const cartFood = food_list.filter(item => cartItems[item._id] > 0);
  const isEmpty = cartFood.length === 0;

  // Calculate total
  const cartTotal = cartFood.reduce((sum, item) => sum + item.price * cartItems[item._id], 0);

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        {isEmpty ? (
          <div className="cart-empty">
            <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" alt="Empty cart" style={{width: '120px', marginBottom: '16px'}} />
            <div>Your cart is empty.<br/>Add some delicious food!</div>
          </div>
        ) : (
          <>
            {cartFood.map(item => (
              <div className="cart-items-item" key={item._id}>
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <p>{item.name}</p>
                <p>₹{item.price}</p>
                <p>{cartItems[item._id]}</p>
                <p>₹{item.price * cartItems[item._id]}</p>
                <button onClick={() => removeFromCart(item._id)}>Remove</button>
              </div>
            ))}
            <div className="cart-summary">
              <div className="cart-total">Total: <span>₹{cartTotal}</span></div>
              <button onClick={()=>navigate('/order')} className="checkout-btn">Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Cart






