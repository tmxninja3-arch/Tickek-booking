import React, { useState } from "react";
import { Link } from "react-router-dom";

function NavBar({ser,setSer}) {

  return (
    <>
    <div className="container-fluid" style={{height:"80px", display:"flex", flexDirection:"column" }}>
      <div className="row align-items-center mt-3">
        <div className="col-8">
          <div className="input-group flex-nowrap">
            <input
              type="text"
              className="form-control"
              placeholder="Movies...."
              value={ser}
              onChange={(e)=> setSer(e.target.value)}
              
              
            />
          </div>
        </div>

        <div className="col-4 text-end">
          <Link to="/cart" className="text-decoration-none">
          <h3>Go to cart 🛒</h3>
          </Link>
        </div>
      </div>
      </div>
    </>
  );
}

export default NavBar;
