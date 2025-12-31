import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';

const ProductCard = ({ product, onAddToCart }) => {
  const [isAddedToCart, setIsAddedToCart] = useState(false);  // Track animation

  const handleAddToCart = () => {
    const cartProduct = {
      id: product.id,
      name: product.name,    // Assuming API uses `name`
      price: product.price,
      image: product.image,
      description: product.description
    };

    onAddToCart(cartProduct); // Trigger onAddToCart in the parent component
    setIsAddedToCart(true);   // Show animation (add to cart animation)
    
    // Reset animation after 1 second (animation duration)
    setTimeout(() => {
      setIsAddedToCart(false);
    }, 1000);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-details">
        <h3>{product.name}</h3>
        <p className="price">${product.price}</p>
        <div className="cart-icon" onClick={handleAddToCart}>
          <FontAwesomeIcon 
            icon={faShoppingCart} 
            className={`cart-icon ${isAddedToCart ? 'added' : ''}`} 
          />
        </div>
        {/* You can optionally add an "Added to Cart" text here if needed */}
        {isAddedToCart && <p className="added-to-cart-text">Added to Cart</p>}
      </div>
      <div className="product-description">
        <p>{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
