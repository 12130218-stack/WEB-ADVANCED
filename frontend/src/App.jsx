import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';
import Slider from './Slider';
import Products from './products';
import Cart from './Cart';
import VideoSection from './VideoSection';
import Footer from "./Footer";
import AdminProducts from "./AdminProducts";
import AdminOrders from "./AdminOrders";
import AdminDashboard from './AdminDashboard';
import About from './About';
import Login from './Login';
import Signup from './Signup';
import Contact from './Contact';

function Home({ addToCart }) {
  return (
    <div>
      <Slider />
      <Products addToCart={addToCart} />
      <VideoSection />
      <Footer />
    </div>
  );
}

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
  };

  return (
    <Router>
      <Navbar cartItemCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        {/* <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/orders" element={<AdminOrders />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
