import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../Context/CartContext"; // Context इम्पोर्ट करें
import "./Navbar.css"; // स्टाइल के लिए

const Navbar = () => {
  // Context से cart निकालें ताकि length दिखा सकें
  const { cart } = useCart();

  const totalItem = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <nav className="navbar">
      {/* 1. Logo */}
      <div className="logo">
        <Link to="/">E-Shop</Link>
      </div>

      {/* 2. Menu Links (FakeStoreAPI Categories) */}
      <ul className="nav-links">
        <li>
          <NavLink to="/">Home</NavLink>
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

      {/* 3. Cart with Count */}
      <div className="cart-icon">
        <Link to="/cart">
          <span>Cart</span>
          {/* अगर कार्ट में कुछ है, तभी नंबर दिखाएं */}
          <span className="cart-count">
            {totalItem}
            
            </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
