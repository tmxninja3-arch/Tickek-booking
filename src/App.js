
import "./App.css";
import Home from "./Component/Home";
import Detailpage from "./Component/Detailpage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cart from "./Component/Cart";
import { CartProvider } from "./Component/CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details/:id" element={<Detailpage />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
