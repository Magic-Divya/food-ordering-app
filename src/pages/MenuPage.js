import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const items = [
  {
    id: 1,
    name: "Pizza",
    price: 299,
    image: "https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_960_720.jpg",
  },
  {
    id: 2,
    name: "Burger",
    price: 199,
    image: "https://cdn.pixabay.com/photo/1550547660-d9450f859349",
  },
  {
    id: 3,
    name: "Fries",
    price: 149,
    image: "https://cdn.pixabay.com/photo/2016/11/18/15/07/french-fries-1836831_960_720.jpg",
  },
];

function MenuPage() {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Menu</h2>

      {items.map((item) => (
        <div key={item.id} style={{ marginBottom: "20px" }}>
          <img src={item.image} width="200" alt="" />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>

          <button onClick={() => addToCart(item)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default MenuPage;