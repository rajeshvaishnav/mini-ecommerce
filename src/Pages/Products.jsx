import React, { useContext } from "react";
import { useCart } from "../Context/CartContext";

const Products = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt="" />
      </div>
      <div className="product-detail">
        <h2>{product.title}</h2>
        <p className="short-des">{product.description}</p>
      </div>
      <div className="product-info">
        <span>Price: {product.price}</span>
        <span>Rating: {product.rating.rate}</span>
      </div>
      <button className="add-to-cart" onClick={() => addToCart(product)}>
        Add To Cart
      </button>
    </div>
  );
};

export default Products;
