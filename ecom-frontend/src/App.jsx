import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";

function App() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         {/* Main products page */}
          <Route path="/products" element={<Products />} />

          {/* Category-based products */}
          <Route path="/products/:category" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
           <Route path="/payment" element={<Payment />} />


      </Routes>
    </>
  );
}

export default App;