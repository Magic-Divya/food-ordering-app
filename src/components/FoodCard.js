import React from "react";
import toast from "react-hot-toast";
import "./FoodCard.css";

function FoodCard({ item, addToCart }) {
  return (
    <div className="food-card">
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>

      <button
        className="add-btn"
        onClick={() => {
          addToCart(item);
          toast.success(`${item.name} added to cart`);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default FoodCard;