import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart, addToCart, decreaseQTY } = useCart();

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div>
        <h3>Your Shopping Cart is Empty</h3>
        <Link to="/">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cart.map((item, index) => (
        <div className="shopping-cart-row" key={index}>
          <div className="heading">
            <img src={item.image} alt="" />
            <h2>{item.title}</h2>
          </div>
          <div className="qty-controls">
            {/* घटाने वाला बटन */}
            <button onClick={() => decreaseQTY(item.id)}>-</button>

            {/* मात्रा दिखाएं */}
            <span style={{ margin: "0 10px" }}>{item.quantity}</span>

            {/* बढ़ाने वाला बटन (addToCart को ही दोबारा यूज़ करें) */}
            <button onClick={() => addToCart(item)}>+</button>
          </div>
          <span>{(item.price * item.quantity).toFixed(2)}</span>

          <button onClick={() => removeFromCart(item.id)}>X</button>
        </div>
      ))}
      <div className="total">
        Total: <strong> {totalPrice.toFixed(2)}</strong>
      </div>
    </div>
  );
};

export default Cart;
