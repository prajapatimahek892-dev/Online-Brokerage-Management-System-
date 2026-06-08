import React from "react";
import "./Navbar.css"; 


export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🏠 Havencrest Homes - Where Dreams Find a Home
      </div>

      {/* Hamburger Button */}
      <div
        className="hamburger"
        onClick={() => {
          document.querySelector(".nav-links").classList.toggle("active");
        }}
      >
        ☰
      </div>

      <ul className="nav-links">
        <li><a href="/Home">Home</a></li>
        <li><a href="/AboutUs">About</a></li>
        <li><a href="/Property">Property</a></li>
        <li><a href="/Contact">Contact</a></li>
        <li><a href="/login">Login</a></li>
        <li><a href="/register">register</a></li>
        <li><a href="/login">logout</a></li>
        <li><a href="/admin/login">Admin</a></li>
      </ul>
    </nav>
  );
}
