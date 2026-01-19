// frontend/src/pages/Cart.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalAmount, setTotalAmount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`http://localhost:8080/api/cart/${userId}`);
      if (response.data.success) {
        setCartItems(response.data.cartItems);
        setTotalAmount(response.data.totalAmount);
      }
    } catch (error) {
      console.error('Error fetching cart items:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (cartId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await axios.put(`http://localhost:8080/api/cart/${cartId}/quantity`, null, {
        params: { quantity: newQuantity }
      });
      
      // Update local state
      setCartItems(prevItems => 
        prevItems.map(item => {
          if (item.id === cartId) {
            const updatedItem = { ...item, quantity: newQuantity };
            updatedItem.totalPrice = updatedItem.price * newQuantity;
            return updatedItem;
          }
          return item;
        })
      );
      
      // Recalculate total
      recalculateTotal();
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeItem = async (cartId) => {
    try {
      await axios.delete(`http://localhost:8080/api/cart/${cartId}`);
      setCartItems(prevItems => prevItems.filter(item => item.id !== cartId));
      recalculateTotal();
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const recalculateTotal = () => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalAmount(total);
  };

const handleCheckout = async () => {
  try {
    // Hit backend to create Stripe session
    const response = await fetch("http://localhost:8080/api/payment/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Failed to create checkout session");
    }

    const data = await response.json();

    // Strategic redirect to Stripe hosted page
    window.location.href = data.url;

  } catch (error) {
    console.error("Checkout failed:", error);
    alert("Payment system unavailable. Try again.");
  }
};

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-5">
        <h3>Your cart is empty</h3>
        <p>Add some posters or polaroids to get started!</p>
        <button className="btn btn-primary" onClick={() => navigate('/posters')}>
          Browse Posters
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4">Shopping Cart</h1>
      
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map(item => (
              <tr key={item.id}>
                <td>
                  <div className="d-flex align-items-center">
                    <img 
                      src={item.imageUrl || 'https://via.placeholder.com/100'} 
                      alt={item.title}
                      style={{ width: '100px', height: '100px', objectFit: 'cover', marginRight: '1rem' }}
                    />
                    <div>
                      <h6>{item.title}</h6>
                      <small className="text-muted">Type: {item.itemType}</small>
                    </div>
                  </div>
                </td>
                <td>${item.price?.toFixed(2)}</td>
                <td>
                  <div className="input-group" style={{ width: '120px' }}>
                    <button 
                      className="btn btn-outline-secondary"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <input 
                      type="text" 
                      className="form-control text-center" 
                      value={item.quantity}
                      readOnly
                    />
                    <button 
                      className="btn btn-outline-secondary"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>${(item.price * item.quantity)?.toFixed(2)}</td>
                <td>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="row mt-4">
        <div className="col-md-6 offset-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>$5.00</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Tax</span>
                <span>${(totalAmount * 0.08).toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <h5>Total</h5>
                <h5>${(totalAmount + 5 + (totalAmount * 0.08)).toFixed(2)}</h5>
              </div>
              
              <button 
                className="btn btn-primary w-100"
                onClick={handleCheckout}
              >
                Proceed to Pay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;