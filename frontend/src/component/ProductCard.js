// frontend/src/components/ProductCard.js
import React, { useState } from "react";
import axios from "axios";

const ProductCard = ({ product, type = "poster", onAddToCart }) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    const userId = sessionStorage.getItem("userId") || localStorage.getItem("userId");
    
    if (!userId) {
      alert("Please login to add items to cart");
      return;
    }

    setIsAdding(true);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/cart/add",
        null,
        {
          params: {
            userId: userId,
            itemId: product.id,
            itemType: type,
            quantity: 1,
          },
          withCredentials: true
        }
      );

      if (response.data.success) {
        if (onAddToCart) {
          onAddToCart();
        }
        alert("Item added to cart successfully!");
      } else {
        alert("Failed to add item to cart: " + response.data.message);
      }
    } catch (error) {
      console.error("Add to cart failed:", error);
      alert("Failed to add item to cart");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="card h-100">
      <img
        src={product.imageUrl || "https://via.placeholder.com/300x400"}
        className="card-img-top"
        alt={product.title}
        style={{ height: "300px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.title}</h5>
        <p className="text-muted">{product.category}</p>
        <p className="card-text flex-grow-1">
          {product.description?.substring(0, 100)}...
        </p>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="h5 text-primary">
            ${product.price?.toFixed(2)}
          </span>

          <button
            className="btn btn-primary"
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;