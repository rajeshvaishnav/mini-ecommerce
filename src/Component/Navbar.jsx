import React from "react";
import { Link, NavLink } from "react-router-dom";

// 1. Redux का हुक इम्पोर्ट करें
import { useSelector } from "react-redux";

import "./Navbar.css";

const Navbar = () => {
  // 2. Store से 'cart' का डेटा निकालें
  // (state.cart इसलिए क्योंकि store.js में हमने 'cart' नाम दिया था)
  const cart = useSelector((state) => state.cart);

  // 3. Total Items कैलकुलेट करें (Quantity जोड़कर)
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">ReduxShop</Link>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/" end>
            All
          </NavLink>
        </li>
        <li>
          <NavLink to="/category/electronics">Electronics</NavLink>
        </li>
        <li>
          <NavLink to="/category/jewelery">Jewelery</NavLink>
        </li>
        <li>
          <NavLink to="/category/men's clothing">Men</NavLink>
        </li>
        <li>
          <NavLink to="/category/women's clothing">Women</NavLink>
        </li>
      </ul>

      <div className="cart-icon">
        <Link to="/cart">
          <span>Cart</span>
          {/* 4. यहाँ Redux वाला नंबर दिखाएं */}
          <span className="cart-count">({totalItems})</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
