import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import '../src/styles/ProductCard.css';

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
 axios.get("http://localhost:5000/products")
       .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching products!");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="products-container">
      <h1>Our Latest Products</h1>
      <div className="products-list">
        {products.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default Products;
