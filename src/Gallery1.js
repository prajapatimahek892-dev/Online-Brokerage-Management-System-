import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Gallery = () => {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);

  // Fetch cars from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/cars")
      .then(res => setCars(res.data))
      .catch(err => console.log(err));
  }, []);

  const styles = {
    container: { fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh" },
    navbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 50px", borderBottom: "1px solid #ddd", position: "sticky", top: 0, background: "#fff", zIndex: 1000 },
    logo: { fontWeight: "bold", fontSize: "24px", color: "#f4b400", cursor: "pointer" },
    navLinks: { display: "flex", gap: "25px", listStyle: "none", margin: 0, padding: 0 },
    navLink: { background: "none", border: "none", fontSize: "16px", fontWeight: "500", cursor: "pointer", color: "#333" },
    navLinkHover: { color: "#f4b400" },
    authButtons: { display: "flex", gap: "12px" },
    authBtn: { background: "#f4b400", color: "#fff", border: "none", padding: "8px 18px", borderRadius: "6px", cursor: "pointer", fontSize: "15px", fontWeight: "500" },
    authBtnHover: { background: "#d89c00" },
    gallerySection: { padding: "60px 50px" },
    galleryCard: { background: "#fef9e7", borderRadius: "10px", overflow: "hidden", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", textAlign: "center", paddingBottom: "15px" },
    galleryImg: { width: "100%", height: "300px", objectFit: "cover" },
    galleryTitle: { fontSize: "16px", fontWeight: "bold", padding: "12px 0 6px 0", color: "#333" },
    galleryDesc: { fontSize: "14px", color: "#555", padding: "0 15px 15px 15px", lineHeight: "1.5", minHeight: "60px" },
    bookBtn: { background: "#f4b400", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
    footer: { background: "#222", color: "#fff", padding: "60px 50px 20px 50px", marginTop: "auto" },
    footerGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "40px", marginBottom: "40px" },
    footerCol: { lineHeight: "1.8" },
    footerHeading: { fontSize: "18px", fontWeight: "bold", marginBottom: "15px", color: "#f4b400" },
    footerLink: { display: "block", textDecoration: "none", color: "#ccc", marginBottom: "8px", fontSize: "14px" },
    footerBottom: { textAlign: "center", fontSize: "14px", color: "#aaa", borderTop: "1px solid #444", paddingTop: "20px" },
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>RENTO</div>
        <ul style={styles.navLinks}>
          {["Home","About Us","Gallery","Booking","Contactus"].map((item, idx) => (
            <li key={idx}>
              <button
                onClick={() => navigate(`/${item.toLowerCase().replace(" ", "")}`)}
                style={styles.navLink}
                onMouseEnter={(e) => e.target.style.color = styles.navLinkHover.color}
                onMouseLeave={(e) => e.target.style.color = styles.navLink.color}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
        <div style={styles.authButtons}>
          <button style={styles.authBtn} onClick={() => navigate("/login")} onMouseEnter={e => e.target.style.background = styles.authBtnHover.background} onMouseLeave={e => e.target.style.background = styles.authBtn.background}>Login</button>
          <button style={styles.authBtn} onClick={() => navigate("/registration")} onMouseEnter={e => e.target.style.background = styles.authBtnHover.background} onMouseLeave={e => e.target.style.background = styles.authBtn.background}>Register</button>
        </div>
      </div>

      {/* GALLERY */}
      <div style={styles.gallerySection}>
        <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#f4b400" }}>Our Cars</h1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
          {cars.map(car => (
            <div key={car._id} style={styles.galleryCard}>
              <img src={car.img} alt={car.name} style={styles.galleryImg} />
              <h3 style={styles.galleryTitle}>{car.name}</h3>
              <p style={styles.galleryDesc}>{car.desc}</p>
              <strong style={{ color: "#f4b400", display: "block", marginBottom: "10px" }}>{car.price}</strong>
              <button style={styles.bookBtn} onClick={() => navigate("/booking", { state: { selectedCar: car.name, price: car.price } })}>Book Now</button>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <div style={styles.footerGrid}>
          <div style={styles.footerCol}>
            <h3 style={styles.footerHeading}>About RENTO</h3>
            <p>RENTO is your trusted car rental partner, offering premium and affordable vehicles for every journey.</p>
          </div>
          <div style={styles.footerCol}>
            <h3 style={styles.footerHeading}>Quick Links</h3>
            <a href="/" style={styles.footerLink}>Home</a>
            <a href="/" style={styles.footerLink}>Vehicles</a>
            <a href="/" style={styles.footerLink}>Offers</a>
            <a href="/" style={styles.footerLink}>Contact</a>
          </div>
          <div style={styles.footerCol}>
            <h3 style={styles.footerHeading}>Contact Us</h3>
            <p>Email: support@rento.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Location: Mumbai, India</p>
          </div>
          <div style={styles.footerCol}>
            <h3 style={styles.footerHeading}>Follow Us</h3>
            <a href="/" style={styles.footerLink}>Facebook</a>
            <a href="/" style={styles.footerLink}>Instagram</a>
            <a href="/" style={styles.footerLink}>Twitter</a>
            <a href="/" style={styles.footerLink}>LinkedIn</a>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p>© 2025 RENTO Car Rentals. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
