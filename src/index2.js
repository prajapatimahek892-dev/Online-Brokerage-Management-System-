import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import './index.css';
// import App from './App';
// import Get from './props';
import reportWebVitals from './reportWebVitals';
import HomePage from './Home';
import PropertyList from './Property';
import AboutUs from './AboutUs';
import Contact from './Contact';
import Admin from './Admin';
import AdminPropertyPage from './AdminPropertyPage';
// import AdminPage from './AdminPage';
// import HomePage from './new_home';
// import Property from './Property';
// import PropertyList from './Property';
// import HomeBrokerPage from './h1';
// import HomePage from './h2';

import AdminLogin from "./admin/AdminLogin.js";
import Dashboard from "./admin/Dashboard.js";
import Users from "./admin/Users.js";
import Properties from "./admin/Properties.js";
import Messages from "./admin/Messages.js";
import PrivateRoute from "./admin/PrivateRoute.js";
import RegisterPage from './register';
import PropertyDetails from './exploreproperty';
import Booking from './Booking';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/Home" element={<HomePage/>}/>
        <Route path="/property" element={<PropertyList/>}/>
        <Route path="/AboutUs" element={<AboutUs/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Admin" element={<Admin/>}/>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/book/:id" element={<Booking />} />
        {/* <Route path="/Admin" element={<AdminPropertyList/>}/> */}
        <Route path="/Adminproperty" element={<AdminPropertyPage/>}/>

       {/* Admin Routes */}
      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/admin/users" element={<PrivateRoute><Users /></PrivateRoute>} />
      <Route path="/admin/properties" element={<PrivateRoute><Properties /></PrivateRoute>} />
      <Route path="/admin/messages" element={<PrivateRoute><Messages /></PrivateRoute>} />

      </Routes>
    </BrowserRouter>
    
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
