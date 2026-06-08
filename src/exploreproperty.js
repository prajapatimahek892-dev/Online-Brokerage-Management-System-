import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);

  // ✅ Load properties from localStorage on mount
  useEffect(() => {
    const storedProperties = localStorage.getItem("properties");
    if (storedProperties) {
      setProperties(JSON.parse(storedProperties));
    }
  }, []);

  // Find the property with the matching id
  const property = properties.find((p) => p.id === Number(id));

  if (!property) return <p style={{ textAlign: "center", marginTop: "50px" }}>Property not found</p>;

  return (
    <>
      <Navbar />

      <div style={{ padding: "50px", maxWidth: "900px", margin: "80px auto" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>{property.title}</h1>

        <img
          src={`http://localhost:3000/${property.imageUrl}`} // assuming images are in public folder
          alt={property.title}
          style={{
            width: "100%",
            maxHeight: "500px",
            objectFit: "cover",
            borderRadius: "15px",
            marginBottom: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
          }}
        />

        <p style={{ fontSize: "18px", marginBottom: "10px" }}><strong>Price:</strong> ₹{Number(property.price).toLocaleString("en-IN")}</p>
        <p style={{ fontSize: "18px", marginBottom: "10px" }}><strong>Type:</strong> {property.type}</p>
        <p style={{ fontSize: "18px", marginBottom: "10px" }}><strong>Address:</strong> {property.address}</p>
        <p style={{ fontSize: "16px", marginBottom: "30px" }}>{property.description}</p>

        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              padding: "12px 25px",
              borderRadius: "10px",
              border: "none",
              background: "linear-gradient(135deg,#6a11cb,#2575fc)",
              color: "#fff",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Back
          </button>

          <button
            onClick={() => navigate("/contact")}
            style={{
              padding: "12px 25px",
              borderRadius: "10px",
              border: "none",
              background: "linear-gradient(135deg,#ff416c,#ff4b2b)",
              color: "#fff",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Contact Us
          </button>

          <Link to={`/book/${id}`} style={{ textDecoration: "none" }}>
            <button
              style={{
                padding: "12px 25px",
                borderRadius: "10px",
                border: "none",
                background: "linear-gradient(135deg,#00b09b,#96c93d)",
                color: "#fff",
                cursor: "pointer",
                fontSize: "16px"
              }}
            >
              Book Now
            </button>
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default PropertyDetails;
