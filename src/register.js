import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [nameError, setNameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [confirmPasswordError, setConfirmPasswordError] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const validateName = (value) => {
        if (!value.trim()) setNameError("Name is required");
        else setNameError("");
    };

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

    const validateConfirmPassword = (value) => {
        if (!value) setConfirmPasswordError("Please confirm your password");
        else if (value !== password) setConfirmPasswordError("Passwords do not match");
        else setConfirmPasswordError("");
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        validateName(name);
        validateEmail(email);
        validatePassword(password);
        validateConfirmPassword(confirmPassword);

        if (nameError || emailError || passwordError || confirmPasswordError) return;

        try {
            const response = await fetch("http://localhost:5000/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();
            if (response.ok) {
                setSuccess("Registration successful! You can now login.");
                setName(""); setEmail(""); setPassword(""); setConfirmPassword("");
                setTimeout(() => navigate("/login"), 1500);
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError("Server error. Try again later.");
        }
    };

    const isDisabled = nameError || emailError || passwordError || confirmPasswordError ||
        !name || !email || !password || !confirmPassword;

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
            fontFamily: "'Poppins', sans-serif",
            overflow: "hidden",
            backgroundImage: `url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1470&q=80")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative"
        }}>
            <div style={{
                position: "absolute", top:0,left:0,right:0,bottom:0,
                backgroundColor: "rgba(0,0,0,0.5)"
            }} />

            <div style={{
                position: "relative",
                backgroundColor: "#fff",
                borderRadius: "20px",
                padding: "50px",
                width: "400px",
                boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
                textAlign: "center",
                animation: "fadeIn 1s ease-in-out",
                border: "1px solid rgba(0,0,0,0.1)",
                zIndex: 1
            }}>
                <h2 style={{ color: "#333", marginBottom: "20px", fontWeight: "600" }}>Create Account</h2>
                {error && <p style={{ color: "#ff6b6b", marginBottom: "15px" }}>{error}</p>}
                {success && <p style={{ color: "#4cd137", marginBottom: "15px" }}>{success}</p>}

                <form onSubmit={handleRegister}>
                    <input type="text" placeholder="Name" value={name}
                        onChange={(e)=>{setName(e.target.value);validateName(e.target.value)}}
                        style={{width:"100%",padding:"12px 15px",margin:"10px 0",borderRadius:"10px",border:"1px solid #ccc",backgroundColor:"#f9f9f9",color:"#333"}}/>
                    {nameError && <p style={{color:"#ff6b6b",textAlign:"left",fontSize:"14px",margin:"5px 0 0 0"}}>{nameError}</p>}

                    <input type="email" placeholder="Email" value={email}
                        onChange={(e)=>{setEmail(e.target.value);validateEmail(e.target.value)}}
                        style={{width:"100%",padding:"12px 15px",margin:"10px 0",borderRadius:"10px",border:"1px solid #ccc",backgroundColor:"#f9f9f9",color:"#333"}}/>
                    {emailError && <p style={{color:"#ff6b6b",textAlign:"left",fontSize:"14px",margin:"5px 0 0 0"}}>{emailError}</p>}

                    <input type="password" placeholder="Password" value={password}
                        onChange={(e)=>{setPassword(e.target.value);validatePassword(e.target.value);validateConfirmPassword(confirmPassword)}}
                        style={{width:"100%",padding:"12px 15px",margin:"10px 0",borderRadius:"10px",border:"1px solid #ccc",backgroundColor:"#f9f9f9",color:"#333"}}/>
                    {passwordError && <p style={{color:"#ff6b6b",textAlign:"left",fontSize:"14px",margin:"5px 0 0 0"}}>{passwordError}</p>}

                    <input type="password" placeholder="Confirm Password" value={confirmPassword}
                        onChange={(e)=>{setConfirmPassword(e.target.value);validateConfirmPassword(e.target.value)}}
                        style={{width:"100%",padding:"12px 15px",margin:"10px 0",borderRadius:"10px",border:"1px solid #ccc",backgroundColor:"#f9f9f9",color:"#333"}}/>
                    {confirmPasswordError && <p style={{color:"#ff6b6b",textAlign:"left",fontSize:"14px",margin:"5px 0 0 0"}}>{confirmPasswordError}</p>}

                    <button type="submit" disabled={isDisabled} style={{width:"100%",padding:"12px",marginTop:"20px",background:"linear-gradient(135deg, #6a11cb, #2575fc)",color:"#fff",border:"none",borderRadius:"10px",cursor:isDisabled?"not-allowed":"pointer",fontSize:"16px",fontWeight:"600",opacity:isDisabled?0.6:1}}>Register</button>
                </form>

                <p style={{marginTop:"20px",color:"#333"}}>
                    Already have an account? <a href="/login" style={{color:"#2575fc",fontWeight:"500",textDecoration:"none"}}>Login here</a>
                </p>
            </div>

            <style>
                {`@keyframes fadeIn {0%{opacity:0;transform:translateY(-20px);}100%{opacity:1;transform:translateY(0);}}`}
            </style>
        </div>
    );
}
