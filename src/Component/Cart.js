

import React, { useContext } from "react";
import { CartContext } from "./CartContext";


const Cart = () => {
  const { cart, increaseQuantity, decreaseQuantity, removeItem, totalAmount } = useContext(CartContext);

  return (
    <div className="container py-5">
      <h1 className="mb-4">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center text-muted">
          <h4>Your cart is empty</h4>
        </div>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="d-flex justify-content-between align-items-center border p-3 mb-3 rounded shadow-sm"
          >
            <div className="d-flex align-items-center">
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
                className="me-3 rounded"
              />
              <div>
                <h5>{item.name}</h5>
                <p className="text-muted mb-0">Price: ₹{item.price}</p>
                <p className="text-muted mb-0">Total: ₹{item.total}</p>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => decreaseQuantity(item.id)}
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                className="btn btn-outline-success btn-sm"
                onClick={() => increaseQuantity(item.id)}
              >
                +
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <div className="text-end mt-4">
          <h3>Total Amount: ₹{totalAmount}</h3>
          <button className="btn btn-success btn-lg mt-2">Checkout</button>
        </div>
      )}
    </div>
  );
};

export default Cart;

