import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/admin/login");
  };

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#00ffea" : "#fff",
    textDecoration: "none",
    padding: "12px 18px",
    borderRadius: "8px",
    transition: "0.3s",
    background: isActive ? "rgba(0, 255, 234, 0.2)" : "transparent",
    boxShadow: isActive ? "0 0 10px #00ffea" : "none",
    fontWeight: "bold",
    fontSize: "16px",
  });

  const buttonStyle = {
    padding: "12px 18px",
    background: "#ff0055",
    border: "none",
    color: "#fff",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
    boxShadow: "0 0 8px #ff0055",
  };

  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        background: "linear-gradient(180deg, #0b0b0b, #1a1a1a)",
        color: "#fff",
        padding: "25px 20px",
        position: "fixed",
        boxShadow: "4px 0 15px rgba(0,0,0,0.7)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2
        style={{
          color: "#00ffea",
          fontSize: "26px",
          marginBottom: "40px",
          textShadow: "0 0 10px #00ffea",
        }}
      >
        Admin Panel
      </h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <NavLink to="/admin/dashboard" style={linkStyle}>
          🏠 Dashboard
        </NavLink>
        <NavLink to="/admin/users" style={linkStyle}>
          👤 Users
        </NavLink>
        <NavLink to="/admin/properties" style={linkStyle}>
          🏘️ Properties
        </NavLink>
        <NavLink to="/admin/messages" style={linkStyle}>
          💬 Messages

         
        </NavLink>
        <NavLink to="/admin/bookings" style={linkStyle}>
        📅 booking
          </NavLink>
        {/* Logout button directly under Messages */}
        <button
          onClick={handleLogout}
          style={buttonStyle}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#ff33aa")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#ff0055")}
        >
          🚪 Logout
        </button>
      </nav>
    </div>
  );
}

