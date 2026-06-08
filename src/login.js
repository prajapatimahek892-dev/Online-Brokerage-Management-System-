import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
    const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) setEmailError("Email is required");
    else if (!regex.test(value)) setEmailError("Invalid email address");
    else setEmailError("");
  };

  const validatePassword = (value) => {
    if (!value) setPasswordError("Password is required");
    else if (value.length < 6) setPasswordError("Password must be at least 6 characters");
    else setPasswordError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    validateEmail(email);
    validatePassword(password);
    if (emailError || passwordError) return;

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(data.message);
        setError("");
        setEmail("");
        setPassword("");
        setTimeout(() => navigate("/home"), 1000);
      } else {
        setError(data.message);
        setSuccess("");
       
      }
    } catch {
      setError("Server error");
      setSuccess("");
    }
  };

  const isDisabled = !email || !password || emailError || passwordError;

  const inputStyle = { width:"100%", padding:"12px 15px", margin:"10px 0", borderRadius:"10px", border:"1px solid #ccc", backgroundColor:"#f9f9f9", color:"#333", outline:"none", transition:"0.3s" };

  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center",minHeight:"100vh",backgroundImage:`url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1470&q=80")`,backgroundSize:"cover",backgroundPosition:"center"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,bottom:0,backgroundColor:"rgba(0,0,0,0.5)"}}/>
      <div style={{position:"relative",backgroundColor:"#fff",borderRadius:"20px",padding:"50px",width:"400px",boxShadow:"0 15px 40px rgba(0,0,0,0.2)",textAlign:"center",border:"1px solid rgba(0,0,0,0.1)",zIndex:1}}>
        <h2 style={{color:"#333",marginBottom:"20px",fontWeight:"600"}}>Login</h2>
        {error && <p style={{color:"#ff6b6b"}}>{error}</p>}
        {success && <p style={{color:"#4cd137"}}>{success}</p>}

        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" value={email} onChange={e => {setEmail(e.target.value); validateEmail(e.target.value)}} style={inputStyle}/>
          {emailError && <p style={{color:"#ff6b6b",textAlign:"left",fontSize:"14px"}}>{emailError}</p>}

          <input type="password" placeholder="Password" value={password} onChange={e => {setPassword(e.target.value); validatePassword(e.target.value)}} style={inputStyle}/>
          {passwordError && <p style={{color:"#ff6b6b",textAlign:"left",fontSize:"14px"}}>{passwordError}</p>}

          <button type="submit" disabled={isDisabled} style={{width:"100%",padding:"12px",marginTop:"20px",background:"linear-gradient(135deg, #6a11cb,#2575fc)",color:"#fff",border:"none",borderRadius:"10px",cursor:isDisabled?"not-allowed":"pointer",fontSize:"16px",fontWeight:"600",opacity:isDisabled?0.6:1}}>Login</button>
        </form>

        <p style={{marginTop:"20px",color:"#333"}}>Don't have an account? <a href="/register" style={{color:"#2575fc",textDecoration:"none"}}>Register here</a></p>
      </div>
    </div>
  );
}
