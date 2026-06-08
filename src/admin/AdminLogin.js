import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Dummy admin credentials
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem("isAdminLoggedIn", "true");
      navigate("/admin/dashboard");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div style={{ display:"flex", justifyContent:"center", alignItems:"center", height:"100vh", background:"#f5f5f5" }}>
      <form onSubmit={handleLogin} style={{ padding:"30px", background:"#fff", borderRadius:"12px", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}>
        <h2 style={{textAlign:"center", marginBottom:"20px"}}>Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
          style={{width:"100%", padding:"10px", marginBottom:"15px", borderRadius:"8px", border:"1px solid #ccc"}}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
          style={{width:"100%", padding:"10px", marginBottom:"15px", borderRadius:"8px", border:"1px solid #ccc"}}
        />
        <button type="submit" style={{width:"100%", padding:"10px", background:"#007bff", color:"#fff", border:"none", borderRadius:"8px"}}>Login</button>
      </form>
    </div>
  )
}
