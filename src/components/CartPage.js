import React from "react";
import { Link } from "react-router-dom";

const CartPage = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items added. Go to Menu!</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ₹ {item.price}
              </li>
            ))}
          </ul>

          <h3>Total: ₹ {total}</h3>

          <Link to="/payment">
            <button style={{ padding: "10px 20px", marginTop: "20px" }}>
              Proceed to Payment
            </button>
          </Link>
        </>
      )}
    </div>
  );
};

export default CartPage;