import React from "react";
// 1. Redux के टूल्स इम्पोर्ट करें
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const Products = ({ product }) => {
  // <-- यहाँ 'product' आ रहा है

  // 2. Dispatcher बनाएं
  const dispatch = useDispatch();

  // 3. बटन क्लिक हैंडलर
  const handleAdd = () => {
    // यहाँ हम ऊपर वाले 'product' को सीधे भेज रहे हैं
    dispatch(addToCart(product));
  };

  return (
    <div className="product-card">
      <div className="product-image">
        {/* ध्यान दें: DummyJSON में 'thumbnail' है, FakeStore में 'image' है */}
        {/* हम दोनों को हैंडल कर लेते हैं ताकि इमेज न टूटे */}
        <img
          src={product.thumbnail || product.image}
          alt={product.title}
          style={{ width: "100px" }}
        />
      </div>

      <div className="product-detail">
        <h2>{product.title}</h2>

        {/* Description छोटा करके दिखाएं */}
        <p className="short-des">
          {product.description && product.description.slice(0, 50) + "..."}
        </p>
      </div>

      <div className="product-info">
        <span>Price: ${product.price}</span>
        <span>Rating: {product.rating?.rate || 4.5}</span>
      </div>

      {/* 4. सही फंक्शन कॉल करें */}
      <button className="add-to-cart" onClick={handleAdd}>
        Add To Cart
      </button>
    </div>
  );
};

export default Products;
