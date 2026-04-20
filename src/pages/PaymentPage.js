import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function PaymentPage() {
  const { total } = useContext(CartContext);

  const handlePayment = () => {
    alert("Payment Successful 🎉");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payment</h2>

      <h3>Total Amount: ₹{total}</h3>

      <button onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
}

export default PaymentPage;