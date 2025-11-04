import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";

const Card = () => {
  const [arr, setarr] = useState([]);
  const [Ser,setSer]= useState("");

  useEffect(() => {
    fetch("https://backend-crud-one.vercel.app/product")
      .then((response) => response.json())
      .then((item) => setarr(item));
  }, []);

  const Filmov = arr.filter((mov)=>
  mov.name.toLowerCase().includes(Ser.toLowerCase()));

  return (
    <div className="container-fluid">
      <div className="text-center"><h1> 𝕋𝕚𝕔𝕜𝕖𝕥.𝕔𝕠𝕞 </h1> </div>
      
<NavBar ser={Ser} setSer={setSer}/>
      
      <div className="row p-3">
        {Filmov.map((mov) => (
          <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6" key={mov._id}>
            <Link to={`/details/${mov._id}`} style={{ textDecoration: "none" }}>
              <div className="card mt-5">
                <img
                  className="card-img-top"
                  src={mov.image}
                  alt={mov.name}
                  style={{ height: "500px" }}
                />
                <div className="card-body">
                  <h3 className="text-center">{mov.name}</h3>
                   <h3 className="text-center"> ₹{mov.ticketprice}</h3>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
