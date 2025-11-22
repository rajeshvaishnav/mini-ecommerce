import React from "react";
import { Link } from "react-router-dom";

// 1. Redux Hooks इम्पोर्ट करें
import { useSelector, useDispatch } from "react-redux";

// 2. अपने Actions इम्पोर्ट करें
import { removeFromCart, decreaseQty, addToCart } from "../redux/cartSlice";

import "./Cart.css";

const Cart = () => {
  // 3. Store से 'cart' डेटा निकालें
  const cart = useSelector((state) => state.cart);

  // 4. Dispatcher तैयार करें
  const dispatch = useDispatch();

  // Total Price कैलकुलेट करें
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h3>Your Shopping Cart is Empty 🛒</h3>
        <Link to="/">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>

      {cart.map((item) => (
        <div className="shopping-cart-row" key={item.id}>
          <div className="heading">
            {/* Thumbnail या Image जो भी हो उसे हैंडल करें */}
            <img
              src={item.thumbnail || item.image}
              alt={item.title}
              style={{ width: "80px" }}
            />
            <div>
              <h3>{item.title}</h3>
              <p style={{ fontSize: "12px", color: "gray" }}>
                Unit Price: ${item.price}
              </p>
            </div>
          </div>

          {/* ✅ Quantity Controls (Redux Style) */}
          <div className="qty-controls">
            {/* Dispatch का इस्तेमाल करें */}
            <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>

            <span style={{ margin: "0 10px" }}>{item.quantity}</span>

            {/* बढ़ाने के लिए addToCart ही यूज़ करें */}
            <button onClick={() => dispatch(addToCart(item))}>+</button>
          </div>

          <span style={{ fontWeight: "bold" }}>
            ${(item.price * item.quantity).toFixed(2)}
          </span>

          {/* Remove Button */}
          <button
            className="remove-btn"
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            X
          </button>
        </div>
      ))}

      <div className="total">
        Total: <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      <button className="checkout-btn">Checkout</button>
    </div>
  );
};

export default Cart;
