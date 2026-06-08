import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Booking = () => {
  const { state } = useLocation();
  const property = state?.property;
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    guests: 1,
    date: "",
  });
  const [editId, setEditId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  // Fetch all bookings from backend
  const fetchBookings = () => {
    axios
      .get("http://localhost:5000/api/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (!property)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Property not found
      </p>
    );

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = { ...formData, propertyId: property._id };

    const request = editId
      ? axios.put(`http://localhost:5000/api/bookings/${editId}`, payload)
      : axios.post("http://localhost:5000/api/bookings", payload);

    request
      .then(() => {
        fetchBookings();
        setFormData({ name: "", email: "", contact: "", guests: 1, date: "" });
        setEditId(null);
        setSuccessMsg("Booking Successful! Redirecting to properties...");

        // Auto redirect after 3 seconds
        setTimeout(() => {
          setSuccessMsg("");
          navigate("/property");
        }, 3000);
      })
      .catch((err) => console.log(err));
  };

  const handleEdit = (booking) => {
    setFormData({
      name: booking.name,
      email: booking.email,
      contact: booking.contact,
      guests: booking.guests,
      date: booking.date,
    });
    setEditId(booking._id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      axios.delete(`http://localhost:5000/api/bookings/${id}`).then(() => fetchBookings());
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "50px", maxWidth: "1000px", margin: "80px auto" }}>
        {/* Property Info */}
        <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>{property.title}</h1>
        <img
          src={property.imageUrl}
          alt={property.title}
          style={{
            width: "100%",
            maxHeight: "400px",
            objectFit: "cover",
            borderRadius: "15px",
            marginBottom: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}
        />
        <p><strong>Price:</strong> ₹{Number(property.price).toLocaleString()}</p>
        <p><strong>Type:</strong> {property.type}</p>
        <p><strong>Address:</strong> {property.address}</p>
        <p>{property.description}</p>

        {/* Booking Form */}
        <div
          style={{
            background: "#f9f9f9",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            marginTop: "30px",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
            {editId ? "Update Booking" : "Book This Property"}
          </h2>

          {successMsg && (
            <p style={{ textAlign: "center", color: "green", marginBottom: "15px" }}>
              {successMsg}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              type="text"
              name="contact"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              type="number"
              name="guests"
              min="1"
              value={formData.guests}
              onChange={handleChange}
              style={inputStyle}
            />
            <button type="submit" style={buttonStyle}>
              {editId ? "Update Booking" : "Confirm Booking"}
            </button>
          </form>
        </div>

        {/* Booking List */}
        <div style={{ marginTop: "50px" }}>
          <h2 style={{ marginBottom: "20px" }}>All Bookings</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f4b400", color: "#fff" }}>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Contact</th>
                <th style={thStyle}>Guests</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td style={tdStyle}>{b.name}</td>
                  <td style={tdStyle}>{b.email}</td>
                  <td style={tdStyle}>{b.contact}</td>
                  <td style={tdStyle}>{b.guests}</td>
                  <td style={tdStyle}>{b.date}</td>
                  <td style={tdStyle}>
                    <button
                      onClick={() => handleEdit(b)}
                      style={{ ...actionBtn, background: "#4caf50" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(b._id)}
                      style={{ ...actionBtn, background: "#e53935" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </>
  );
};

const inputStyle = {
  padding: "12px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  fontSize: "14px",
  width: "100%",
};

const buttonStyle = {
  gridColumn: "span 2",
  padding: "14px",
  background: "linear-gradient(135deg,#00b09b,#96c93d)",
  color: "#fff",
  fontSize: "16px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const thStyle = {
  padding: "12px",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #ddd",
};

const actionBtn = {
  padding: "6px 12px",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginRight: "8px",
};

export default Booking;



