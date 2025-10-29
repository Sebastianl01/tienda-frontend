import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // Cargar usuario del localStorage
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const parsedUser = JSON.parse(userInfo);
      
      // Si es admin, redirigir al panel de admin
      if (parsedUser.isAdmin) {
        window.location.href = 'http://localhost:3001'; // URL del admin panel
        return;
      }
      
      setUser(parsedUser);
    }

    // Cargar carrito del localStorage
    const cartInfo = localStorage.getItem('cart');
    if (cartInfo) {
      setCart(JSON.parse(cartInfo));
    }
  }, []);

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const logout = () => {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('cart');
    setUser(null);
    setCart([]);
  };

  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.find(item => item._id === product._id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item._id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item =>
      item._id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          user ? <Navigate to="/" /> : <Login setUser={setUser} />
        } />
        <Route path="/register" element={
          user ? <Navigate to="/" /> : <Register setUser={setUser} />
        } />
        <Route path="/" element={
          user ? <Home user={user} cart={cart} addToCart={addToCart} logout={logout} /> : <Navigate to="/login" />
        } />
        <Route path="/product/:id" element={
          user ? <ProductDetail cart={cart} addToCart={addToCart} user={user} logout={logout} /> : <Navigate to="/login" />
        } />
        <Route path="/cart" element={
          user ? <Cart cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} user={user} logout={logout} /> : <Navigate to="/login" />
        } />
        <Route path="/checkout" element={
          user ? <Checkout user={user} cart={cart} clearCart={clearCart} logout={logout} /> : <Navigate to="/login" />
        } />
        <Route path="/orders" element={
          user ? <Orders user={user} logout={logout} /> : <Navigate to="/login" />
        } />
        <Route path="/profile" element={
          user ? <Profile user={user} setUser={setUser} logout={logout} /> : <Navigate to="/login" />
        } />
      </Routes>
    </Router>
  );
}

export default App;
