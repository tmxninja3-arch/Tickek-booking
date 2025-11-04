

import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { CartContext } from "./CartContext";


const Detailpage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://backend-crud-one.vercel.app/product/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card shadow-sm">
            <img src={product.image} className="card-img-top" alt={product.name} />
            <div className="card-body">
              <h2 className="card-title">{product.title}</h2>
              <h4 className="text-muted">{product.name}</h4>
              <p className="card-text">{product.description}</p>
              <h4 className="mt-3 text-success">
                ₹{product.ticketprice} × {quantity} = ₹{product.ticketprice * quantity}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-lg-6 d-flex flex-column gap-3">
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-outline-primary btn-lg"
              onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
            >
              −
            </button>
            <span style={{ fontSize: "1.5rem" }}>{quantity}</span>
            <button
              className="btn btn-outline-primary btn-lg"
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </button>
          </div>

          <button
            className="btn btn-primary btn-lg w-50"
            onClick={() => {
              addToCart(product, quantity);
              alert(`${product.name} added to cart!`);
            }}
          >
            Add to Cart
          </button>

          <Link to="/cart">
            <button className="btn btn-success btn-lg w-50">Go to Cart</button>
          </Link>

          <button
            className="btn btn-outline-secondary btn-lg w-50"
            onClick={() => navigate(-1)}
          >
            Return
          </button>
        </div>
      </div>
    </div>
  );
};

export default Detailpage;
