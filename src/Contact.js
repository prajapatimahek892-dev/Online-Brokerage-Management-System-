import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Contact.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Contact = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [propertyId, setPropertyId] = useState(""); // optional
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setStatus("Please fill all fields");
      return;
    }

    try {
      // ✅ Corrected URL to match backend POST route
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          propertyId: propertyId ? propertyId : null,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus(data.message);
        setName("");
        setEmail("");
        setMessage("");
        setPropertyId("");

        // Redirect after 2s
        setTimeout(() => navigate("/"), 2000);
      } else {
        setStatus(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setStatus("Server error");
    }
  };

  return (
    <div className="contact-page">
      <Navbar />

      <section className="hero">
        <div className="hero-overlay">
          <h1>Contact Us</h1>
          <p>We’re here to help you find your dream home</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-card">
            <h2>Get In Touch</h2>
            <p>Have questions? Our team is here to guide you.</p>
            <ul>
              <li><strong>📍 Address:</strong> 123 Main Street, Springfield, IL</li>
              <li><strong>📞 Phone:</strong> +1 (555) 123-4567</li>
              <li><strong>📧 Email:</strong> contact@homebroker.com</li>
            </ul>
          </div>

          <div className="contact-card">
            <h2>Send Us a Message</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>

              <button type="submit">Send Message</button>
            </form>
            {status && <p style={{ marginTop: "10px", color: "green" }}>{status}</p>}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;



