import React from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

export default function Cart({ cart, setCart }) {
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };
  const remove = (id) => setCart(prev => prev.filter(item => item.id !== id));
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-page">
      <div className="cart-hero">
        <h1>Your <span className="gold-text">Cart</span></h1>
        <p>{cart.length} item{cart.length !== 1 ? 's' : ''} in your bag</p>
      </div>

      <div className="cart-container">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add some beautiful pieces to your cart</p>
            <Link to="/products" className="btn-primary">Shop Now</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.img} alt={item.name} />
                  <div className="item-details">
                    <span className="item-cat">{item.category}</span>
                    <h3>{item.name}</h3>
                    <span className="item-price">₹{item.price.toLocaleString()}</span>
                  </div>
                  <div className="qty-controls">
                    <button onClick={() => updateQty(item.id, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                  <div className="item-total">
                    ₹{(item.price * item.qty).toLocaleString()}
                  </div>
                  <button className="remove-btn" onClick={() => remove(item.id)}>✕</button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="summary-rows">
                <div className="summary-row">
                  <span>Subtotal ({cart.reduce((a, b) => a + b.qty, 0)} items)</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="free">FREE</span>
                </div>
                <div className="summary-row discount">
                  <span>Discount (MAHEK20)</span>
                  <span>−₹{Math.round(total * 0.2).toLocaleString()}</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>₹{Math.round(total * 0.8).toLocaleString()}</span>
                </div>
              </div>
              <div className="promo-input">
                <input type="text" placeholder="Promo code" defaultValue="MAHEK20" />
                <button>Apply</button>
              </div>
              <button className="checkout-btn">Proceed to Checkout →</button>
              <Link to="/products" className="continue-link">← Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
