import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-about">
          <h3>HomeBroker</h3>
          <p>
            Your trusted partner in buying and selling homes. We make property
            transactions smooth and hassle-free.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#features">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/register">register</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@homebroker.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: 123 Real Estate Street, Mumbai</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 HomeBroker. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
