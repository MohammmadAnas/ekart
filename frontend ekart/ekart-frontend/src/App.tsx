import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import { CartProvider } from './context/CartContext';

import { ThemeProvider } from './context/ThemeContext';

import { WishlistProvider } from './context/WishlistContext';

import { ToastContainer } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';

import PrivateRoute from './components/PrivateRoute';

import LoginPage from './pages/LoginPage';

import RegisterPage from './pages/RegisterPage';

import CustomerHomePage from './pages/CustomerHomePage';

import ProductDetailsPage from './pages/ProductDetailsPage';

import CartPage from './pages/CartPage';

import PlaceOrderPage from './pages/PlaceOrderPage';

import AddCardPage from './pages/AddCardPage';

import ViewOrderPage from './pages/ViewOrderPage';

import CustomerDetailsPage from './pages/CustomerDetailsPage';

import WishlistPage from './pages/WishlistPage';

import DashboardPage from './pages/DashboardPage';

import React from 'react';


 

function App() {

    return (

      <AuthProvider>

        <CartProvider>

          <ThemeProvider>

            <WishlistProvider>

              <Router>

                <Navbar />

              <Routes>

                  {/* Public Routes */}

                <Route path="/login" element={<LoginPage />} />

                <Route path="/register" element={<RegisterPage />} />

                {/* Protected Routes */}

                <Route path="/home" element={<PrivateRoute><CustomerHomePage /></PrivateRoute>} />

                <Route path="/product/:productId" element={<PrivateRoute><ProductDetailsPage /></PrivateRoute>} />

                <Route path="/cart" element={<PrivateRoute><CartPage /></PrivateRoute>} />

                <Route path="/place-order" element={<PrivateRoute><PlaceOrderPage /></PrivateRoute>} />

                <Route path="/add-card" element={<PrivateRoute><AddCardPage /></PrivateRoute>} />

                <Route path="/orders" element={<PrivateRoute><ViewOrderPage /></PrivateRoute>} />

                <Route path="/profile" element={<PrivateRoute><CustomerDetailsPage /></PrivateRoute>} />

                <Route path="/wishlist" element={<PrivateRoute><WishlistPage /></PrivateRoute>} />

                <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />

                {/* Default redirect */}

                <Route path="/" element={<Navigate to="/login" replace />} />

                <Route path="*" element={<Navigate to="/login" replace />} />

              </Routes>

              <ToastContainer

                  position="top-right"

                  autoClose={3000}

                  hideProgressBar={false}

                  theme="colored"

                />

            </Router>

          </WishlistProvider>

        </ThemeProvider>

      </CartProvider>

    </AuthProvider>


 

  );

}

export default App;