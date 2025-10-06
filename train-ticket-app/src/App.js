import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (train) => {
    if (!cart.find(t => t.id === train.id)) setCart([...cart, train]);
  };

  const removeFromCart = (id) => setCart(cart.filter(t => t.id !== id));

  const addToWishlist = (train) => {
    if (!wishlist.find(t => t.id === train.id)) setWishlist([...wishlist, train]);
  };

  const removeFromWishlist = (id) => setWishlist(wishlist.filter(t => t.id !== id));

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} addToWishlist={addToWishlist} />} />
        <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
        <Route path="/wishlist" element={<Wishlist wishlist={wishlist} removeFromWishlist={removeFromWishlist} />} />
      </Routes>
    </Router>
  );
}

export default App;
