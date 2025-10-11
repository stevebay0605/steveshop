import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CartProvider } from './context/CartContext.jsx';
import { SiteProvider } from './context/SiteContext.jsx';
import {AuthProvider} from "./context/AuthContext.jsx";
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/ProductsEnhanced.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import Login from './pages/Login.jsx';  
import Register from './pages/Register.jsx';  
import Profile from './pages/Profile.jsx';  
import MyOrders from './pages/MyOrders.jsx';  
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <Router>
      <AuthProvider>
        <SiteProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-grow container mx-auto px-4 py-6">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/product/:slug" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/profile" element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  } />
                  <Route path="/my-orders" element={
                    <ProtectedRoute>
                      <MyOrders />
                    </ProtectedRoute>
                  } />
                  <Route path="/checkout" element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  } />
                  <Route path="/order-confirmation/:orderNumber" element={<OrderConfirmation />} />
                </Routes>
              </main>
              <footer className="footer bg-gray-800 text-white py-4 mt-auto flex justify-center items-center" >
                <div className="container mx-auto text-center">
                  <p>&copy; 2025 SteveShop. Tous droits réservés.</p>
                </div>
              </footer>
            </div>
            <ToastContainer />
          </CartProvider>
        </SiteProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
