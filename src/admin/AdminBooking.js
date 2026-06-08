import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

export default function AdminBooking() {
  const [bookings, setBookings] = useState([]);

  // Fetch bookings
  const fetchBookings = () => {
    axios
      .get("http://localhost:5000/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.log("Error fetching bookings:", err));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Delete booking
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await axios.delete(`http://localhost:5000/bookings/${id}`);
      alert("Booking deleted successfully");
      fetchBookings();
    } catch (err) {
      console.error("Error deleting booking:", err);
      alert("Failed to delete booking");
    }
  };

  // Colors for alternating cards (same as Users page)
  const colors = [
    "linear-gradient(135deg, #fddb92, #d1fdff)",
    "linear-gradient(135deg, #d4fc79, #96e6a1)",
    "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    "linear-gradient(135deg, #cfd9df, #e2ebf0)",
  ];

  // Card style
  const cardStyle = (bg) => ({
    background: bg,
    borderRadius: "16px",
    padding: "20px 25px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
    fontWeight: "bold", 
  });

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#fff" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div
        style={{
          marginLeft: "220px",
          padding: "40px",
          width: "100%",
        }}
      >
        <h1 style={{ marginBottom: "30px", fontWeight: "700", color: "#333" }}>
          Manage Bookings
        </h1>

        {bookings.length === 0 && <p>No bookings found.</p>}

        {bookings.map((b, index) => (
          <div key={b._id} style={cardStyle(colors[index % colors.length])}>
            <div>
              <p><strong>Property:</strong> {b.propertyId?.title || "Unknown"}</p>
              <p><strong>Name:</strong> {b.name}</p>
              <p><strong>Email:</strong> {b.email}</p>
              <p><strong>Contact:</strong> {b.contact}</p>
              <p><strong>Guests:</strong> {b.guests}</p>
              <p><strong>Date:</strong> {b.date}</p>
            </div>

            <button
              style={{
                background: "#e53935",
                color: "#fff",
                border: "none",
                padding: "10px 16px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
              onClick={() => handleDelete(b._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Sidebar from "./Sidebar";

// const AdminBooking = () => {
//   const [bookings, setBookings] = useState([]);

//   // Fetch bookings with populated property
//   const fetchBookings = () => {
//     axios
//       .get("http://localhost:5000/bookings")
//       .then((res) => setBookings(res.data))
//       .catch((err) => console.log(err));
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const handleDelete = (id) => {
//     if (window.confirm("Are you sure you want to delete this booking?")) {
//       axios.delete(`http://localhost:5000/bookings/${id}`).then(() => fetchBookings());
//     }
//   };

//   return (
//     <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
//       {/* Sidebar with fixed width */}
//       <div style={{ width: "220px" }}>
//         <Sidebar />
//       </div>

//       {/* Main Content */}
//       <div style={{ flex: 1, padding: "20px", overflowX: "auto" }}>
//         <h1 style={{ marginBottom: "20px", color: "#f4b400" }}>Manage Bookings</h1>

//         {/* Table Container */}
//         <div
//           style={{
//             width: "100%",
//             maxHeight: "80vh",
//             overflowY: "auto",
//             border: "1px solid #ddd",
//             borderRadius: "8px",
//             padding: "10px",
//             background: "#fff",
//           }}
//         >
//           <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
//             <thead>
//               <tr style={{ background: "#f4b400", color: "#fff" }}>
//                 <th style={thStyle}>Property</th>
//                 <th style={thStyle}>Name</th>
//                 <th style={thStyle}>Email</th>
//                 <th style={thStyle}>Contact</th>
//                 <th style={thStyle}>Guests</th>
//                 <th style={thStyle}>Date</th>
//                 <th style={thStyle}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {bookings.map((b) => (
//                 <tr key={b._id}>
//                   <td style={tdStyle}>{b.propertyId?.title || "Unknown"}</td>
//                   <td style={tdStyle}>{b.name}</td>
//                   <td style={tdStyle}>{b.email}</td>
//                   <td style={tdStyle}>{b.contact}</td>
//                   <td style={tdStyle}>{b.guests}</td>
//                   <td style={tdStyle}>{b.date}</td>
//                   <td style={tdStyle}>
//                     <button
//                       onClick={() => handleDelete(b._id)}
//                       style={{ ...actionBtn, background: "#e53935" }}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Styles
// const thStyle = { padding: "10px 12px", textAlign: "left", fontSize: "13px", whiteSpace: "nowrap" };
// const tdStyle = { padding: "10px 12px", borderBottom: "1px solid #ddd", fontSize: "13px", whiteSpace: "nowrap" };
// const actionBtn = { padding: "4px 8px", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "6px", fontSize: "12px" };

// export default AdminBooking;
