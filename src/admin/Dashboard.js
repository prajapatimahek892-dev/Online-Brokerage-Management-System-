import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    properties: 0,
    bookings: 0,
    messages: 0,
  });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/dashboard")
      .then((res) => setStats(res.data))
      .catch((err) => console.error("Error fetching dashboard stats:", err));
  }, []);

  const cardStyle = (bgColor) => ({
    flex: "0 0 22%",
    minWidth: "200px",
    padding: "50px 30px",
    background: bgColor,
    color: "#000",                      // ✅ text black
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "22px",
    fontWeight: "bold",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
    textAlign: "center",
  });

  const hoverEffect = (e) => {
    e.currentTarget.style.transform = "translateY(-5px)";
    e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.3)";
  };

  const removeHover = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#ffffff",            // ✅ white background
      }}
    >
      <Sidebar />
      <div
        style={{
          marginLeft: "220px",
          padding: "50px",
          width: "100%",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <h1
          style={{
            marginBottom: "50px",
            color: "#333",                 // heading dark grey/black
            fontWeight: "700",
          }}
        >
          Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            flexWrap: "nowrap",
          }}
        >
          <div
            style={cardStyle("linear-gradient(135deg, #d4fc79, #96e6a1)")}
            onMouseEnter={hoverEffect}
            onMouseLeave={removeHover}
          >
            Total Users
            <span style={{ fontSize: "60px", marginTop: "20px" }}>
              {stats.users}
            </span>
          </div>

          <div
            style={cardStyle("linear-gradient(135deg, #fddb92, #d1fdff)")}
            onMouseEnter={hoverEffect}
            onMouseLeave={removeHover}
          >
            Total Properties
            <span style={{ fontSize: "60px", marginTop: "20px" }}>
              {stats.properties}
            </span>
          </div>

          <div
            style={cardStyle("linear-gradient(135deg, #fbc2eb, #a6c1ee)")}
            onMouseEnter={hoverEffect}
            onMouseLeave={removeHover}
          >
            Total Bookings
            <span style={{ fontSize: "60px", marginTop: "20px" }}>
              {stats.bookings}
            </span>
          </div>

          <div
            style={cardStyle("linear-gradient(135deg, #cfd9df, #e2ebf0)")}
            onMouseEnter={hoverEffect}
            onMouseLeave={removeHover}
          >
            Total Messages
            <span style={{ fontSize: "60px", marginTop: "20px" }}>
              {stats.messages}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
