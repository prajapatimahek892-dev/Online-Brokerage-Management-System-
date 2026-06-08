import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

// Public Pages
import HomePage from './Home';
import PropertyList from './Property';
import AboutUs from './AboutUs';
import Contact from './Contact';
import LoginPage from './login';
import RegisterPage from './register';
import PropertyDetails from './exploreproperty';
import Booking from './Booking';

// Admin Pages
import AdminLogin from "./admin/AdminLogin.js";
import Dashboard from "./admin/Dashboard.js";
import Users from "./admin/Users.js";
import Properties from "./admin/Properties.js";
import Messages from "./admin/Messages.js";
import PrivateRoute from "./admin/PrivateRoute.js";
import AdminBooking from './admin/AdminBooking';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/Home" element={<HomePage />} />
        <Route path="/property" element={<PropertyList />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/booking/:id" element={<Booking />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={
          <PrivateRoute><Dashboard /></PrivateRoute>
        } />
        <Route path="/admin/users" element={
          <PrivateRoute><Users /></PrivateRoute>
        } />
        <Route path="/admin/properties" element={
          <PrivateRoute><Properties /></PrivateRoute>
        } />
        <Route path="/admin/messages" element={
          <PrivateRoute><Messages /></PrivateRoute>
        } />
        {/* Admin Bookings */}
        <Route path="/admin/bookings" element={
          <PrivateRoute><AdminBooking /></PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
