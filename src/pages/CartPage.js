import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    total,
  } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} style={{ marginBottom: "20px" }}>
              <img src={item.image} width="100" alt="" />

              <h4>{item.name}</h4>
              <p>₹{item.price}</p>

              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span> {item.qty} </span>
              <button onClick={() => increaseQty(item.id)}>+</button>

              <br />

              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          <Link to="/payment">
            <button>Proceed to Payment</button>
          </Link>
        </>
      )}
    </div>
  );
}

export default CartPage;