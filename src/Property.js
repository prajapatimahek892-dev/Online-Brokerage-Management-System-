import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PropertyGallery = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);

  // Fetch properties from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/properties")
      .then((res) => setProperties(res.data))
      .catch((err) => console.log(err));
  }, []);

  const styles = {
    container: { fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh" },
    gallerySection: { padding: "80px 50px" },
    galleryGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" },
    galleryCard: {
      background: "#fef9e7",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
      padding: "15px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height: "570px"
    },
    galleryImg: { width: "100%", height: "350px", borderRadius: "10px", objectFit: "cover" },
    fieldDiv: { marginBottom: "8px" },
    label: { color: "#f4b400", fontWeight: "bold" },
    bookBtn: {
      background: "#f4b400",
      color: "#fff",
      border: "none",
      padding: "10px 20px",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold",
      marginTop: "10px"
    }
  };

  return (
    <div style={styles.container}>
      <Navbar />

      {/* GALLERY */}
      <div style={styles.gallerySection}>
        <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#f4b400" }}>
          Our Properties
        </h1>
        <div style={styles.galleryGrid}>
          {properties.map((property) => (
            <div key={property._id} style={styles.galleryCard}>
              <img src={property.imageUrl} alt={property.title} style={styles.galleryImg} />

              <div style={{ marginTop: "12px" }}>
                <div style={styles.fieldDiv}>
                  <span style={styles.label}>Name: </span>
                  {property.title}
                </div>
                <div style={styles.fieldDiv}>
                  <span style={styles.label}>Type: </span>
                  {property.type}
                </div>
                <div style={styles.fieldDiv}>
                  <span style={styles.label}>Address: </span>
                  {property.address}
                </div>
                <div style={styles.fieldDiv}>
                  <span style={styles.label}>Description: </span>
                  {property.description}
                </div>
                <div style={styles.fieldDiv}>
                  <span style={styles.label}>Price: </span> ₹ {Number(property.price).toLocaleString()}
                </div>
              </div>

              <button
                style={styles.bookBtn}
                onClick={() => navigate(`/booking/${property._id}`, { state: { property } })}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyGallery;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

// const PropertyGallery = () => {
//   const navigate = useNavigate();
//   const [properties, setProperties] = useState([]);

//   // Fetch properties from backend
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/properties")
//       .then(res => {
//         setProperties(res.data);
//         // Save to localStorage for booking page
//         localStorage.setItem("properties", JSON.stringify(res.data));
//       })
//       .catch(err => console.log(err));
//   }, []);

//   const styles = {
//     container: { fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh" },
//     gallerySection: { padding: "60px 50px" },
//     galleryGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" },
//     galleryCard: { background: "#fef9e7", borderRadius: "10px", overflow: "hidden", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", padding: "15px", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "570px" },
//     galleryImg: { width: "100%", height: "350px", borderRadius: "10px" },
//     fieldDiv: { marginBottom: "8px" },
//     label: { color: "#f4b400", fontWeight: "bold" },
//     bookBtn: { background: "#f4b400", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", marginTop: "10px" },
//   };

//   return (
//     <div style={styles.container}>
//       <Navbar />

//       {/* GALLERY */}
//       <div style={styles.gallerySection}>
//         <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#f4b400", marginTop: "40px" }}>
//           Our Properties
//         </h1>
//         <div style={styles.galleryGrid}>
//           {properties.map(property => (
//             <div key={property._id} style={styles.galleryCard}>
//               <img src={property.imageUrl} alt={property.title} style={styles.galleryImg} />

//               <div style={{ marginTop: "12px" }}>
//                 <div style={styles.fieldDiv}><span style={styles.label}>Name: </span>{property.title}</div>
//                 <div style={styles.fieldDiv}><span style={styles.label}>Type: </span>{property.type}</div>
//                 <div style={styles.fieldDiv}><span style={styles.label}>Address: </span>{property.address}</div>
//                 <div style={styles.fieldDiv}><span style={styles.label}>Description: </span>{property.description}</div>
//                 <div style={styles.fieldDiv}><span style={styles.label}>Price: </span> ₹ {Number(property.price).toLocaleString()}</div>
//               </div>

//               <button
//                 style={styles.bookBtn}
//                 onClick={() => navigate(`/booking/${property._id}`)}
//               >
//                 Book Now
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default PropertyGallery;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

// const PropertyGallery = () => {
//   const navigate = useNavigate();
//   const [properties, setProperties] = useState([]);

//   // Fetch properties from backend
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/properties")
//       .then(res => setProperties(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   const styles = {
//     container: { fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh" },
//     navbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 50px", borderBottom: "1px solid #ddd", position: "sticky", top: 0, background: "#fff", zIndex: 1000 },
//     logo: { fontWeight: "bold", fontSize: "24px", color: "#f4b400", cursor: "pointer" },
//     navLinks: { display: "flex", gap: "25px", listStyle: "none", margin: 0, padding: 0 },
//     navLink: { background: "none", border: "none", fontSize: "16px", fontWeight: "500", cursor: "pointer", color: "#333" },
//     navLinkHover: { color: "#f4b400" },
//     authButtons: { display: "flex", gap: "12px" },
//     authBtn: { background: "#f4b400", color: "#fff", border: "none", padding: "8px 18px", borderRadius: "6px", cursor: "pointer", fontSize: "15px", fontWeight: "500" },
//     authBtnHover: { background: "#d89c00" },
//     gallerySection: { padding: "60px 50px" },
//     galleryCard: { background: "#fef9e7", borderRadius: "10px", overflow: "hidden", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", textAlign: "center", paddingBottom: "15px" },
//     galleryImg: { width: "100%", height: "250px", objectFit: "cover", borderRadius: "10px" },
//     galleryTitle: { fontSize: "16px", fontWeight: "bold", padding: "12px 0 6px 0", color: "#333" },
//     galleryDesc: { fontSize: "14px", color: "#555", padding: "0 15px 15px 15px", lineHeight: "1.5", minHeight: "60px" },
//     galleryPrice: { color: "#f4b400", display: "block", marginBottom: "10px", fontWeight: "bold" },
//     bookBtn: { background: "#f4b400", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
//     footer: { background: "#222", color: "#fff", padding: "60px 50px 20px 50px", marginTop: "auto" },
//     footerGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "40px", marginBottom: "40px" },
//     footerCol: { lineHeight: "1.8" },
//     footerHeading: { fontSize: "18px", fontWeight: "bold", marginBottom: "15px", color: "#f4b400" },
//     footerLink: { display: "block", textDecoration: "none", color: "#ccc", marginBottom: "8px", fontSize: "14px" },
//     footerBottom: { textAlign: "center", fontSize: "14px", color: "#aaa", borderTop: "1px solid #444", paddingTop: "20px" },
//   };

//   return (
//     <div style={styles.container}>
//        <Navbar />

//       {/* GALLERY */}
//       <div style={styles.gallerySection}>
//         <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#f4b400" }}>Our Properties</h1>
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
//           {properties.map(property => (
//             <div key={property._id} style={styles.galleryCard}>
//               <img src={property.imageUrl} alt={property.title} style={styles.galleryImg} />
//               <h3 style={styles.galleryTitle}>{property.title}</h3>
//               <p style={styles.galleryDesc}>{property.description}</p>
//               <strong style={styles.galleryPrice}>{property.price}</strong>
//               <button style={styles.bookBtn} onClick={() => navigate("/booking", { state: { selectedProperty: property.title, price: property.price } })}>Book Now</button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* FOOTER */}
//     <Footer />

//     </div>
//   );
// };

// export default PropertyGallery;


// // import React, { useState, useEffect } from "react";
// // import "./Property.css";
// // import Navbar from "./Navbar";
// // import Footer from "./Footer";
// // import { useNavigate } from "react-router-dom";

// // const PropertyCard = ({ property, index }) => {
// //   const navigate = useNavigate();
// //   return (
// //     <div className="property-card">
// //       <img src={property.imageUrl} alt={property.title} className="property-image" />
// //       <div className="property-content">
// //         <h3>{property.title}</h3>
// //         <p><strong>Price:</strong> ₹{Number(property.price).toLocaleString()}</p>
// //         <p><strong>Address:</strong> {property.address}</p>
// //         <p>{property.description}</p>
// //         <button className="property-btn" onClick={() => navigate(`/property/${index}`)}>Explore Property</button>
// //       </div>
// //     </div>
// //   );
// // };

// // const PropertyList = () => {
// //   const [filterType, setFilterType] = useState("All");
// //   const [search, setSearch] = useState("");
// //   const [properties, setProperties] = useState([]);

// //   useEffect(() => {
// //     // Load properties from localStorage
// //     const storedProperties = localStorage.getItem("properties");
// //     if (storedProperties) {
// //       setProperties(JSON.parse(storedProperties));
// //     }
// //   }, []);

// //   // Filtering logic
// //   const filteredProperties = properties.filter((property) => {
// //     return (
// //       (filterType === "All" || property.type === filterType) &&
// //       property.title.toLowerCase().includes(search.toLowerCase())
// //     );
// //   });

// //   return (
// //     <section className="property-section">
// //       <Navbar />
// //       <center>
// //         <h1 className="section-title" style={{ marginTop: "70px" }}>Featured Properties</h1>
// //       </center>

// //       {/* 🔹 Filter Bar */}
// //       <div className="filter-bar">
// //         <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
// //           <option value="All">All Types</option>
// //           <option value="House">House</option>
// //           <option value="Condo">Condo</option>
// //           <option value="Apartment">Apartment</option>
// //           <option value="Duplex">Duplex</option>
// //           <option value="Studio">Studio</option>
// //           <option value="Villa">Villa</option>
// //           <option value="Penthouse">Penthouse</option>
// //           <option value="Farmhouse">Farmhouse</option>
// //         </select>

// //         <input
// //           type="text"
// //           placeholder="Search by title..."
// //           value={search}
// //           onChange={(e) => setSearch(e.target.value)}
// //         />
// //       </div>

// //       <div className="property-list">
// //         {filteredProperties.length > 0 ? (
// //           filteredProperties.map((property, index) => (
// //             <PropertyCard key={index} property={property} index={property.id} />
// //           ))
// //         ) : (
// //           <p style={{ textAlign: "center", marginTop: "50px" }}>No properties found.</p>
// //         )}
// //       </div>

// //       <Footer />
// //     </section>
// //   );
// // };

// // export default PropertyList;
