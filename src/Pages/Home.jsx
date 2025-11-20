import React, { useEffect, useState } from "react";
import Products from "./Products";
import "./Home.css";
import { useParams } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { categoryName } = useParams();

  // const URL = `https://fakestoreapi.com/products`;

  useEffect(() => {
    const fatchData = async () => {
      setLoading(true);

      let URL = "";

      if (categoryName) {
        URL = `https://fakestoreapi.com/products/category/${categoryName}`;
      } else {
        URL = `https://fakestoreapi.com/products`;
      }

      try {
        const response = await fetch(URL);

        if (!response.ok) {
          throw new Error("API Failed to Fetch");
        }

        const data = await response.json();
        console.log(data);
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error("Error:", err);
        setError(err.message);
      }
    };

    fatchData();
  }, [categoryName]);

  if (error) return <h2>Error: {error}</h2>;

  return (
    <>
      <h1>{categoryName ? categoryName.toUpperCase() : "All Products"}</h1>
      {loading && <p>Loading...</p>}
      <div className="products-grid">
        {products.map((product) => (
          <Products product={product} key={product.id} />
        ))}
      </div>
    </>
  );
};

export default Home;
