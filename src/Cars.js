

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Cars = () => {
//   const [cars, setCars] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState({ name: "", desc: "", img: "", price: "" });
//   const [preview, setPreview] = useState("");
//   const [editIndex, setEditIndex] = useState(null);

//   // Fetch cars from API
//   const fetchCars = () => {
//     axios.get("http://localhost:5000/api/cars")
//       .then(res => setCars(res.data))
//       .catch(err => console.log(err));
//   };

//   useEffect(() => {
//     fetchCars();
//   }, []);

//   // Handlers
//   const handleAddCar = () => {
//     setForm({ name: "", desc: "", img: "", price: "" });
//     setPreview("");
//     setEditIndex(null);
//     setShowForm(true);
//   };

//   const handleEditCar = (index) => {
//     const car = cars[index];
//     setForm({ ...car });
//     setPreview(car.img);
//     setEditIndex(index);
//     setShowForm(true);
//   };

//   const handleDeleteCar = (index) => {
//     if (window.confirm(`Delete ${cars[index].name}?`)) {
//       axios.delete(`http://localhost:5000/api/cars/${index}`)
//         .then(() => fetchCars())
//         .catch(err => console.log(err));
//     }
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const url = URL.createObjectURL(file);
//       setForm({ ...form, img: url });
//       setPreview(url);
//     }
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     if (!form.name || !form.desc || !form.img || !form.price) {
//       alert("Please fill all fields");
//       return;
//     }

//     if (editIndex !== null) {
//       axios.put(`http://localhost:5000/api/cars/${editIndex}`, form)
//         .then(() => fetchCars())
//         .catch(err => console.log(err));
//     } else {
//       axios.post("http://localhost:5000/api/cars", form)
//         .then(() => fetchCars())
//         .catch(err => console.log(err));
//     }

//     setForm({ name: "", desc: "", img: "", price: "" });
//     setPreview("");
//     setEditIndex(null);
//     setShowForm(false);
//   };

//   // Styles
//   const styles = {
//     container: { fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh", padding: "30px" },
//     galleryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
//     galleryCard: { background: "#fef9e7", borderRadius: "10px", textAlign: "center", paddingBottom: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" },
//     galleryImg: { width: "100%", height: "200px", objectFit: "cover" },
//     galleryTitle: { fontSize: "18px", fontWeight: "bold", margin: "10px 0 6px", color: "#333" },
//     galleryDesc: { fontSize: "14px", color: "#555", minHeight: "50px" },
//     galleryPrice: { fontSize: "16px", fontWeight: "600", color: "#f4b400", marginBottom: "10px" },
//     actionBtn: { border: "none", padding: "6px 14px", borderRadius: "5px", fontSize: "14px", cursor: "pointer", fontWeight: "500", margin: "0 5px" },
//     editBtn: { background: "#4caf50", color: "#fff" },
//     deleteBtn: { background: "#e53935", color: "#fff" },
//     modalBackdrop: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 },
//     modal: { background: "#fff", padding: "25px", borderRadius: "10px", width: "350px", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" },
//     modalTitle: { marginBottom: "15px", fontSize: "20px", fontWeight: "bold" },
//     input: { width: "100%", padding: "8px", marginBottom: "12px", border: "1px solid #ccc", borderRadius: "5px", fontSize: "14px" },
//     submitBtn: { width: "100%", background: "#f4b400", color: "#fff", border: "none", padding: "10px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" },
//     cancelBtn: { width: "100%", background: "#999", color: "#fff", border: "none", padding: "8px", borderRadius: "6px", marginTop: "8px", cursor: "pointer" },
//     previewImg: { width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px", borderRadius: "6px" }
//   };

//   return (
//     <div style={styles.container}>
//       <h1 style={{ marginBottom: "20px" }}>Manage Cars</h1>
//       <button style={{ ...styles.submitBtn, width: "auto", marginBottom: "20px" }} onClick={handleAddCar}>+ Add Car</button>

//       <div style={styles.galleryGrid}>
//         {cars.map((car, index) => (
//           <div key={index} style={styles.galleryCard}>
//             <img src={car.img} alt={car.name} style={styles.galleryImg} />
//             <h3 style={styles.galleryTitle}>{car.name}</h3>
//             <p style={styles.galleryDesc}>{car.desc}</p>
//             <strong style={styles.galleryPrice}>{car.price}</strong>
//             <div>
//               <button style={{ ...styles.actionBtn, ...styles.editBtn }} onClick={() => handleEditCar(index)}>Edit</button>
//               <button style={{ ...styles.actionBtn, ...styles.deleteBtn }} onClick={() => handleDeleteCar(index)}>Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {showForm && (
//         <div style={styles.modalBackdrop}>
//           <div style={styles.modal}>
//             <h2 style={styles.modalTitle}>{editIndex !== null ? "Update Car" : "Add New Car"}</h2>
//             <form onSubmit={handleFormSubmit}>
//               <input style={styles.input} name="name" placeholder="Car Name" value={form.name} onChange={handleFormChange} />
//               <input style={styles.input} name="desc" placeholder="Description" value={form.desc} onChange={handleFormChange} />
//               <input type="file" accept="image/*" style={styles.input} onChange={handleImageChange} />
//               {preview && <img src={preview} alt="preview" style={styles.previewImg} />}
//               <input style={styles.input} name="price" placeholder="Price (e.g. ₹6,000/day)" value={form.price} onChange={handleFormChange} />
//               <button style={styles.submitBtn} type="submit">{editIndex !== null ? "Update Car" : "Add Car"}</button>
//               <button style={styles.cancelBtn} type="button" onClick={() => { setShowForm(false); setPreview(""); setEditIndex(null); }}>Cancel</button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cars;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Cars = () => {
//   const [cars, setCars] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState({ name: "", desc: "", img: "", price: "" });
//   const [preview, setPreview] = useState("");
//   const [editId, setEditId] = useState(null);

//   // Fetch cars from API
//   const fetchCars = () => {
//     axios.get("http://localhost:5000/api/cars")
//       .then(res => setCars(res.data))
//       .catch(err => console.log(err));
//   };

//   useEffect(() => {
//     fetchCars();
//   }, []);

//   // Handlers
//   const handleAddCar = () => {
//     setForm({ name: "", desc: "", img: "", price: "" });
//     setPreview("");
//     setEditId(null);
//     setShowForm(true);
//   };

//   const handleEditCar = (car) => {
//     setForm({ ...car });
//     setPreview(car.img);
//     setEditId(car._id); // MongoDB ID
//     setShowForm(true);
//   };

//   const handleDeleteCar = (id) => {
//     if (window.confirm("Are you sure you want to delete this car?")) {
//       axios.delete(`http://localhost:5000/api/cars/${id}`)
//         .then(() => fetchCars())
//         .catch(err => console.log(err));
//     }
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const url = URL.createObjectURL(file);
//       setForm({ ...form, img: url });
//       setPreview(url);
//     }
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     if (!form.name || !form.desc || !form.img || !form.price) {
//       alert("Please fill all fields");
//       return;
//     }

//     if (editId) {
//       axios.put(`http://localhost:5000/api/cars/${editId}`, form)
//         .then(() => fetchCars())
//         .catch(err => console.log(err));
//     } else {
//       axios.post("http://localhost:5000/api/cars", form)
//         .then(() => fetchCars())
//         .catch(err => console.log(err));
//     }

//     setForm({ name: "", desc: "", img: "", price: "" });
//     setPreview("");
//     setEditId(null);
//     setShowForm(false);
//   };

//   // Styles
//   const styles = {
//     container: { fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh", padding: "30px" },
//     galleryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
//     galleryCard: { background: "#fef9e7", borderRadius: "10px", textAlign: "center", paddingBottom: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" },
//     galleryImg: { width: "100%", height: "200px", objectFit: "cover" },
//     galleryTitle: { fontSize: "18px", fontWeight: "bold", margin: "10px 0 6px", color: "#333" },
//     galleryDesc: { fontSize: "14px", color: "#555", minHeight: "50px" },
//     galleryPrice: { fontSize: "16px", fontWeight: "600", color: "#f4b400", marginBottom: "10px" },
//     actionBtn: { border: "none", padding: "6px 14px", borderRadius: "5px", fontSize: "14px", cursor: "pointer", fontWeight: "500", margin: "0 5px" },
//     editBtn: { background: "#4caf50", color: "#fff" },
//     deleteBtn: { background: "#e53935", color: "#fff" },
//     modalBackdrop: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 },
//     modal: { background: "#fff", padding: "25px", borderRadius: "10px", width: "350px", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" },
//     modalTitle: { marginBottom: "15px", fontSize: "20px", fontWeight: "bold" },
//     input: { width: "100%", padding: "8px", marginBottom: "12px", border: "1px solid #ccc", borderRadius: "5px", fontSize: "14px" },
//     submitBtn: { width: "100%", background: "#f4b400", color: "#fff", border: "none", padding: "10px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" },
//     cancelBtn: { width: "100%", background: "#999", color: "#fff", border: "none", padding: "8px", borderRadius: "6px", marginTop: "8px", cursor: "pointer" },
//     previewImg: { width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px", borderRadius: "6px" }
//   };

//   return (
//     <div style={styles.container}>
//       <h1 style={{ marginBottom: "20px" }}>Manage Cars</h1>
//       <button style={{ ...styles.submitBtn, width: "auto", marginBottom: "20px" }} onClick={handleAddCar}>+ Add Car</button>

//       <div style={styles.galleryGrid}>
//         {cars.map((car) => (
//           <div key={car._id} style={styles.galleryCard}>
//             <img src={car.img} alt={car.name} style={styles.galleryImg} />
//             <h3 style={styles.galleryTitle}>{car.name}</h3>
//             <p style={styles.galleryDesc}>{car.desc}</p>
//             <strong style={styles.galleryPrice}>{car.price}</strong>
//             <div>
//               <button style={{ ...styles.actionBtn, ...styles.editBtn }} onClick={() => handleEditCar(car)}>Edit</button>
//               <button style={{ ...styles.actionBtn, ...styles.deleteBtn }} onClick={() => handleDeleteCar(car._id)}>Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {showForm && (
//         <div style={styles.modalBackdrop}>
//           <div style={styles.modal}>
//             <h2 style={styles.modalTitle}>{editId ? "Update Car" : "Add New Car"}</h2>
//             <form onSubmit={handleFormSubmit}>
//               <input style={styles.input} name="name" placeholder="Car Name" value={form.name} onChange={handleFormChange} />
//               <input style={styles.input} name="desc" placeholder="Description" value={form.desc} onChange={handleFormChange} />
//               <input type="file" accept="image/*" style={styles.input} onChange={handleImageChange} />
//               {preview && <img src={preview} alt="preview" style={styles.previewImg} />}
//               <input style={styles.input} name="price" placeholder="Price (e.g. ₹6,000/day)" value={form.price} onChange={handleFormChange} />
//               <button style={styles.submitBtn} type="submit">{editId ? "Update Car" : "Add Car"}</button>
//               <button style={styles.cancelBtn} type="button" onClick={() => { setShowForm(false); setPreview(""); setEditId(null); }}>Cancel</button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cars;

import React, { useState, useEffect } from "react";
import axios from "axios";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", desc: "", img: "", price: "" });
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchCars = () => {
    axios.get("http://localhost:5000/api/cars")
      .then(res => setCars(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => fetchCars(), []);

  const handleAddCar = () => {
    setForm({ name: "", desc: "", img: "", price: "" });
    setPreview("");
    setEditId(null);
    setShowForm(true);
  };

  const handleEditCar = (car) => {
    setForm({ ...car });
    setPreview(car.img);
    setEditId(car._id);
    setShowForm(true);
  };

  const handleDeleteCar = (id) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
      axios.delete(`http://localhost:5000/api/cars/${id}`).then(() => fetchCars());
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // IMAGE: just public folder name
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = `/${file.name}`; // matches public folder
      setForm({ ...form, img: url });
      setPreview(url);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.desc || !form.img || !form.price) {
      alert("Please fill all fields");
      return;
    }
    const payload = { ...form };
    if (editId) {
      axios.put(`http://localhost:5000/api/cars/${editId}`, payload).then(() => fetchCars());
    } else {
      axios.post("http://localhost:5000/api/cars", payload).then(() => fetchCars());
    }
    setForm({ name: "", desc: "", img: "", price: "" });
    setPreview("");
    setEditId(null);
    setShowForm(false);
  };

  const styles = {
    container: { fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh", padding: "30px" },
    galleryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
    galleryCard: { background: "#fef9e7", borderRadius: "10px", textAlign: "center", paddingBottom: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" },
    galleryImg: { width: "100%", height: "200px", objectFit: "cover" },
    galleryTitle: { fontSize: "18px", fontWeight: "bold", margin: "10px 0 6px", color: "#333" },
    galleryDesc: { fontSize: "14px", color: "#555", minHeight: "50px" },
    galleryPrice: { fontSize: "16px", fontWeight: "600", color: "#f4b400", marginBottom: "10px" },
    actionBtn: { border: "none", padding: "6px 14px", borderRadius: "5px", fontSize: "14px", cursor: "pointer", fontWeight: "500", margin: "0 5px" },
    editBtn: { background: "#4caf50", color: "#fff" },
    deleteBtn: { background: "#e53935", color: "#fff" },
    modalBackdrop: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 },
    modal: { background: "#fff", padding: "25px", borderRadius: "10px", width: "350px", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" },
    modalTitle: { marginBottom: "15px", fontSize: "20px", fontWeight: "bold" },
    input: { width: "100%", padding: "8px", marginBottom: "12px", border: "1px solid #ccc", borderRadius: "5px", fontSize: "14px" },
    submitBtn: { width: "100%", background: "#f4b400", color: "#fff", border: "none", padding: "10px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" },
    cancelBtn: { width: "100%", background: "#999", color: "#fff", border: "none", padding: "8px", borderRadius: "6px", marginTop: "8px", cursor: "pointer" },
    previewImg: { width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px", borderRadius: "6px" }
  };

  return (
    <div style={styles.container}>
      <h1 style={{ marginBottom: "20px" }}>Manage Cars</h1>
      <button style={{ ...styles.submitBtn, width: "auto", marginBottom: "20px" }} onClick={handleAddCar}>+ Add Car</button>

      <div style={styles.galleryGrid}>
        {cars.map((car) => (
          <div key={car._id} style={styles.galleryCard}>
            <img src={car.img} alt={car.name} style={styles.galleryImg} />
            <h3 style={styles.galleryTitle}>{car.name}</h3>
            <p style={styles.galleryDesc}>{car.desc}</p>
            <strong style={styles.galleryPrice}>{car.price}</strong>
            <div>
              <button style={{ ...styles.actionBtn, ...styles.editBtn }} onClick={() => handleEditCar(car)}>Edit</button>
              <button style={{ ...styles.actionBtn, ...styles.deleteBtn }} onClick={() => handleDeleteCar(car._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>{editId ? "Update Car" : "Add New Car"}</h2>
            <form onSubmit={handleFormSubmit}>
              <input style={styles.input} name="name" placeholder="Car Name" value={form.name} onChange={handleFormChange} />
              <input style={styles.input} name="desc" placeholder="Description" value={form.desc} onChange={handleFormChange} />
              <input type="file" accept="image/*" style={styles.input} onChange={handleImageChange} />
              {preview && <img src={preview} alt="preview" style={styles.previewImg} />}
              <input style={styles.input} name="price" placeholder="Price (e.g. ₹6,000/day)" value={form.price} onChange={handleFormChange} />
              <button style={styles.submitBtn} type="submit">{editId ? "Update Car" : "Add Car"}</button>
              <button style={styles.cancelBtn} type="button" onClick={() => { setShowForm(false); setPreview(""); setEditId(null); }}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cars;
