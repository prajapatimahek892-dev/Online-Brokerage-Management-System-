import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch properties
  const fetchProperties = () => {
    axios.get("http://localhost:5000/api/properties")
      .then(res => setProperties(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => fetchProperties(), []);

  // Add / Edit handlers
  const handleAddProperty = () => {
    setForm({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
    setPreview("");
    setEditId(null);
    setShowForm(true);
  };

  const handleEditProperty = (property) => {
    setForm({ ...property });
    setPreview(property.imageUrl);
    setEditId(property._id);
    setShowForm(true);
  };

  const handleDeleteProperty = (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      axios.delete(`http://localhost:5000/api/properties/${id}`).then(() => fetchProperties());
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = `/` + file.name; // Must place image in public folder manually
      setForm({ ...form, imageUrl: url });
      setPreview(url);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.type || !form.imageUrl || !form.price || !form.address || !form.description) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      axios.put(`http://localhost:5000/api/properties/${editId}`, form).then(() => fetchProperties());
    } else {
      axios.post("http://localhost:5000/api/properties", form).then(() => fetchProperties());
    }

    setForm({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
    setPreview("");
    setEditId(null);
    setShowForm(false);
  };

  const styles = {
    container: { display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" },
    content: { marginLeft: "220px", padding: "40px", width: "100%" },
    titleContainer: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "30px" },
    title: { fontSize: "26px", fontWeight: "bold" },
    addBtn: { background: "#f4b400", color: "#fff", border: "none", padding: "12px 18px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
    galleryGrid: { display: "grid",  gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" },
    galleryCard: {
      background: "#fef9e7",
      borderRadius: "10px",
      padding: "15px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height: "580px",
      boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
    },
    galleryImg: { width: "100%", height: "400px", objectFit: "cover", borderRadius: "10px" },
    fieldDiv: { marginBottom: "6px" },
    label: { color: "#f4b400", fontWeight: "bold" },
    actionBtn: { border: "none", padding: "6px 14px", borderRadius: "5px", margin: "0 5px", cursor: "pointer" },
    editBtn: { background: "#4caf50", color: "#fff" },
    deleteBtn: { background: "#e53935", color: "#fff" },
    modalBackdrop: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 },
    modal: { background: "#fff", padding: "25px", borderRadius: "10px", width: "400px" },
    modalTitle: { marginBottom: "15px", fontSize: "20px", fontWeight: "bold" },
    input: { width: "100%", padding: "8px", marginBottom: "12px", border: "1px solid #ccc", borderRadius: "5px" },
    submitBtn: { background: "#f4b400", color: "#fff", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer", marginBottom: "20px", fontWeight: "bold" },
    cancelBtn: { width: "100%", background: "#999", color: "#fff", border: "none", padding: "8px", borderRadius: "6px", marginTop: "8px", cursor: "pointer" },
    previewImg: { width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px", borderRadius: "6px" }
  };

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.content}>
        <div style={styles.titleContainer}>
          <h1 style={styles.title}>Manage Properties</h1>
          <button style={styles.addBtn} onClick={handleAddProperty}>➕ Add Property</button>
        </div>

        <div style={styles.galleryGrid}>
          {properties.map(p => (
            <div key={p._id} style={styles.galleryCard}>
              <img src={p.imageUrl || "https://via.placeholder.com/250"} alt={p.title || "gugi"} style={styles.galleryImg} />
              
              <div style={{ marginTop: "12px" }}>
                <div style={styles.fieldDiv}><span style={styles.label}>Name: </span>{p.title || "gugi"}</div>
                <div style={styles.fieldDiv}><span style={styles.label}>Type: </span>{p.type || "House"}</div>
                <div style={styles.fieldDiv}><span style={styles.label}>Address: </span>{p.address || "Unknown"}</div>
                <div style={styles.fieldDiv}><span style={styles.label}>Description: </span>{p.description || "gcjh"}</div>
                <div style={styles.fieldDiv}><span style={styles.label}>Price: </span> ₹ {p.price || "sdkjklj"} </div>
              </div>

              <div>
                <button style={{ ...styles.actionBtn, ...styles.editBtn }} onClick={() => handleEditProperty(p)}>Edit</button>
                <button style={{ ...styles.actionBtn, ...styles.deleteBtn }} onClick={() => handleDeleteProperty(p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        {showForm && (
          <div style={styles.modalBackdrop}>
            <div style={styles.modal}>
              <h2 style={styles.modalTitle}>{editId ? "Update Property" : "Add New Property"}</h2>
              <form onSubmit={handleFormSubmit}>
                <input style={styles.input} name="title" placeholder="Title" value={form.title} onChange={handleFormChange} />
                <input style={styles.input} name="type" placeholder="Type" value={form.type} onChange={handleFormChange} />
                <input style={styles.input} name="address" placeholder="Address" value={form.address} onChange={handleFormChange} />
                <textarea style={styles.input} name="description" placeholder="Description" value={form.description} onChange={handleFormChange} />
                <input type="file" style={styles.input} onChange={handleImageChange} />
                {preview && <img src={preview} alt="preview" style={styles.previewImg} />}
                <input style={styles.input} name="price" placeholder="Price" value={form.price} onChange={handleFormChange} />
                <button style={styles.submitBtn} type="submit">{editId ? "Update" : "Add"}</button>
                <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>Cancel</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Sidebar from "./Sidebar";

// const Properties = () => {
//   const [properties, setProperties] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
//   const [preview, setPreview] = useState("");
//   const [editId, setEditId] = useState(null);

//   // Fetch properties
//   const fetchProperties = () => {
//     axios.get("http://localhost:5000/api/properties")
//       .then(res => setProperties(res.data))
//       .catch(err => console.log(err));
//   };

//   useEffect(() => fetchProperties(), []);

//   // Add / Edit handlers
//   const handleAddProperty = () => {
//     setForm({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
//     setPreview("");
//     setEditId(null);
//     setShowForm(true);
//   };

//   const handleEditProperty = (property) => {
//     setForm({ ...property });
//     setPreview(property.imageUrl);
//     setEditId(property._id);
//     setShowForm(true);
//   };

//   const handleDeleteProperty = (id) => {
//     if (window.confirm("Are you sure you want to delete this property?")) {
//       axios.delete(`http://localhost:5000/api/properties/${id}`).then(() => fetchProperties());
//     }
//   };

//   // Form changes
//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const url = `/` + file.name; // Must place image in public folder manually
//       setForm({ ...form, imageUrl: url });
//       setPreview(url);
//     }
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     if (!form.title || !form.type || !form.imageUrl || !form.price || !form.address || !form.description) {
//       alert("Please fill all fields");
//       return;
//     }

//     if (editId) {
//       axios.put(`http://localhost:5000/api/properties/${editId}`, form).then(() => fetchProperties());
//     } else {
//       axios.post("http://localhost:5000/api/properties", form).then(() => fetchProperties());
//     }

//     setForm({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
//     setPreview("");
//     setEditId(null);
//     setShowForm(false);
//   };

//   const styles = {
//     container: { fontFamily: "Arial, sans-serif", padding: "30px" },
//     galleryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
//     galleryCard: { background: "#fef9e7", borderRadius: "10px", textAlign: "center", paddingBottom: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" },
//     galleryImg: { width: "100%", height: "200px", objectFit: "cover" },
//     galleryTitle: { fontSize: "18px", fontWeight: "bold", margin: "10px 0 6px" },
//     galleryDesc: { fontSize: "14px", minHeight: "50px" },
//     galleryPrice: { fontSize: "16px", fontWeight: "600", color: "#f4b400", marginBottom: "10px" },
//     actionBtn: { border: "none", padding: "6px 14px", borderRadius: "5px", margin: "0 5px", cursor: "pointer" },
//     editBtn: { background: "#4caf50", color: "#fff" },
//     deleteBtn: { background: "#e53935", color: "#fff" },
//     modalBackdrop: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 },
//     modal: { background: "#fff", padding: "25px", borderRadius: "10px", width: "400px" },
//     modalTitle: { marginBottom: "15px", fontSize: "20px", fontWeight: "bold" },
//     input: { width: "100%", padding: "8px", marginBottom: "12px", border: "1px solid #ccc", borderRadius: "5px" },
//     submitBtn: { background: "#f4b400", color: "#fff", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer", marginBottom: "20px" },
//     cancelBtn: { width: "100%", background: "#999", color: "#fff", border: "none", padding: "8px", borderRadius: "6px", marginTop: "8px", cursor: "pointer" },
//     previewImg: { width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px", borderRadius: "6px" }
//   };

//   return (
//     <div style={styles.container}>

// <Sidebar />
//       <h1>Manage Properties</h1>
//       <button style={styles.submitBtn} onClick={handleAddProperty}>➕ Add Property</button>

//       <div style={styles.galleryGrid}>
//         {properties.map(p => (
//           <div key={p._id} style={styles.galleryCard}>
//             <img src={p.imageUrl} alt={p.title} style={styles.galleryImg} />
//             <h3 style={styles.galleryTitle}>{p.title}</h3>
//             <p style={styles.galleryDesc}>{p.description}</p>
//             <strong style={styles.galleryPrice}>{p.price}</strong>
//             <div>
//               <button style={{ ...styles.actionBtn, ...styles.editBtn }} onClick={() => handleEditProperty(p)}>Edit</button>
//               <button style={{ ...styles.actionBtn, ...styles.deleteBtn }} onClick={() => handleDeleteProperty(p._id)}>Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {showForm && (
//         <div style={styles.modalBackdrop}>
//           <div style={styles.modal}>
//             <h2 style={styles.modalTitle}>{editId ? "Update Property" : "Add New Property"}</h2>
//             <form onSubmit={handleFormSubmit}>
//               <input style={styles.input} name="title" placeholder="Title" value={form.title} onChange={handleFormChange} />
//               <input style={styles.input} name="type" placeholder="Type" value={form.type} onChange={handleFormChange} />
//               <input style={styles.input} name="address" placeholder="Address" value={form.address} onChange={handleFormChange} />
//               <textarea style={styles.input} name="description" placeholder="Description" value={form.description} onChange={handleFormChange} />
//               <input type="file" style={styles.input} onChange={handleImageChange} />
//               {preview && <img src={preview} alt="preview" style={styles.previewImg} />}
//               <input style={styles.input} name="price" placeholder="Price" value={form.price} onChange={handleFormChange} />
//               <button style={styles.submitBtn} type="submit">{editId ? "Update" : "Add"}</button>
//               <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>Cancel</button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Properties;


// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Properties = () => {
//   const [properties, setProperties] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
//   const [preview, setPreview] = useState("");
//   const [editId, setEditId] = useState(null);

//   const fetchProperties = () => {
//     axios.get("http://localhost:5000/api/properties") // ✅ Corrected URL
//       .then(res => setProperties(res.data))
//       .catch(err => console.log(err));
//   };

//   useEffect(() => fetchProperties(), []);

//   const handleAddProperty = () => {
//     setForm({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
//     setPreview("");
//     setEditId(null);
//     setShowForm(true);
//   };

//   const handleEditProperty = (property) => {
//     setForm({ ...property });
//     setPreview(property.imageUrl);
//     setEditId(property._id);
//     setShowForm(true);
//   };

//   const handleDeleteProperty = (id) => {
//     if (window.confirm("Are you sure you want to delete this property?")) {
//       axios.delete(`http://localhost:5000/api/properties/${id}`).then(() => fetchProperties());
//     }
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const url = `/${file.name}`; // Note: Must place image in public folder
//       setForm({ ...form, imageUrl: url });
//       setPreview(url);
//     }
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     if (!form.title || !form.type || !form.imageUrl || !form.price || !form.address || !form.description) {
//       alert("Please fill all fields");
//       return;
//     }

//     if (editId) {
//       axios.put(`http://localhost:5000/api/properties/${editId}`, form).then(() => fetchProperties());
//     } else {
//       axios.post("http://localhost:5000/api/properties", form).then(() => fetchProperties());
//     }

//     setForm({ title: "", type: "", imageUrl: "", price: "", address: "", description: "" });
//     setPreview("");
//     setEditId(null);
//     setShowForm(false);
//   };

//   const styles = {
//     container: { fontFamily: "Arial, sans-serif", padding: "30px" },
//     galleryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
//     galleryCard: { background: "#fef9e7", borderRadius: "10px", textAlign: "center", paddingBottom: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" },
//     galleryImg: { width: "100%", height: "200px", objectFit: "cover" },
//     galleryTitle: { fontSize: "18px", fontWeight: "bold", margin: "10px 0 6px" },
//     galleryDesc: { fontSize: "14px", minHeight: "50px" },
//     galleryPrice: { fontSize: "16px", fontWeight: "600", color: "#f4b400", marginBottom: "10px" },
//     actionBtn: { border: "none", padding: "6px 14px", borderRadius: "5px", margin: "0 5px", cursor: "pointer" },
//     editBtn: { background: "#4caf50", color: "#fff" },
//     deleteBtn: { background: "#e53935", color: "#fff" },
//     modalBackdrop: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 },
//     modal: { background: "#fff", padding: "25px", borderRadius: "10px", width: "400px" },
//     modalTitle: { marginBottom: "15px", fontSize: "20px", fontWeight: "bold" },
//     input: { width: "100%", padding: "8px", marginBottom: "12px", border: "1px solid #ccc", borderRadius: "5px" },
//     submitBtn: { width: "100%", background: "#f4b400", color: "#fff", border: "none", padding: "10px", borderRadius: "6px", cursor: "pointer" },
//     cancelBtn: { width: "100%", background: "#999", color: "#fff", border: "none", padding: "8px", borderRadius: "6px", marginTop: "8px", cursor: "pointer" },
//     previewImg: { width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px", borderRadius: "6px" }
//   };

//   return (
//     <div style={styles.container}>
//       <h1>Manage Properties</h1>
//       <button style={styles.submitBtn} onClick={handleAddProperty}>+ Add Property</button>
//       <div style={styles.galleryGrid}>
//         {properties.map(p => (
//           <div key={p._id} style={styles.galleryCard}>
//             <img src={p.imageUrl} alt={p.title} style={styles.galleryImg} />
//             <h3 style={styles.galleryTitle}>{p.title}</h3>
//             <p style={styles.galleryDesc}>{p.description}</p>
//             <strong style={styles.galleryPrice}>{p.price}</strong>
//             <div>
//               <button style={{ ...styles.actionBtn, ...styles.editBtn }} onClick={() => handleEditProperty(p)}>Edit</button>
//               <button style={{ ...styles.actionBtn, ...styles.deleteBtn }} onClick={() => handleDeleteProperty(p._id)}>Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {showForm && (
//         <div style={styles.modalBackdrop}>
//           <div style={styles.modal}>
//             <h2 style={styles.modalTitle}>{editId ? "Update Property" : "Add New Property"}</h2>
//             <form onSubmit={handleFormSubmit}>
//               <input style={styles.input} name="title" placeholder="Title" value={form.title} onChange={handleFormChange} />
//               <input style={styles.input} name="type" placeholder="Type" value={form.type} onChange={handleFormChange} />
//               <input style={styles.input} name="address" placeholder="Address" value={form.address} onChange={handleFormChange} />
//               <textarea style={styles.input} name="description" placeholder="Description" value={form.description} onChange={handleFormChange} />
//               <input type="file" style={styles.input} onChange={handleImageChange} />
//               {preview && <img src={preview} alt="preview" style={styles.previewImg} />}
//               <input style={styles.input} name="price" placeholder="Price" value={form.price} onChange={handleFormChange} />
//               <button style={styles.submitBtn} type="submit">{editId ? "Update" : "Add"}</button>
//               <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>Cancel</button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Properties;




// import React, { useState, useEffect } from "react";
// import Sidebar from "./Sidebar";



// export default function Properties() {
//   // ✅ Load from localStorage OR defaults
//   const [properties, setProperties] = useState(() => {
//     const saved = localStorage.getItem("properties");
//     return JSON.parse(saved);
//   });

//   const [editingId, setEditingId] = useState(null);
//   const [form, setForm] = useState({ title: "", type: "", price: "" });

//   // ✅ Save back to localStorage whenever properties change
//   useEffect(() => {
//     localStorage.setItem("properties", JSON.stringify(properties));
//   }, [properties]);

//   const startEdit = (p) => {
//     setEditingId(p.id);
//     setForm({ title: p.title, type: p.type, price: p.price });
//   };

//   const cancelEdit = () => {
//     setEditingId(null);
//     setForm({ title: "", type: "", price: "" });
//   };

//   const saveEdit = () => {
//     if (!form.title.trim()) {
//       alert("Title cannot be empty");
//       return;
//     }
//     setProperties((prev) =>
//       prev.map((p) =>
//         p.id === editingId ? { ...p, ...form, imageUrl: p.imageUrl } : p
//       )
//     );
//     cancelEdit();
//   };

//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this property?")) return;
//     setProperties((prev) => prev.filter((p) => p.id !== id));
//     if (editingId === id) cancelEdit();
//   };

//   const handleChange = (e) =>
//     setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
//         <h1>Properties</h1>
//         <table
//           style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}
//         >
//           <thead>
//             <tr>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>ID</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Title</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Type</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Price</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {properties.map((p) => (
//               <tr key={p.id}>
//                 <td style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>
//                   {p.id}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>{p.title}</td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>{p.type}</td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>{p.price}</td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>
//                   <button
//                     onClick={() => startEdit(p)}
//                     style={{ marginRight: 8, padding: "6px 10px", cursor: "pointer" }}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(p.id)}
//                     style={{ padding: "6px 10px", cursor: "pointer" }}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {editingId && (
//           <div
//             style={{
//               marginTop: 20,
//               padding: 16,
//               border: "1px solid #ddd",
//               borderRadius: 8,
//               maxWidth: 720,
//               background: "#fafafa",
//             }}
//           >
//             <h2>Edit Property #{editingId}</h2>
//             <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
//               <label style={{ flex: "1 1 200px" }}>
//                 Title
//                 <input
//                   name="title"
//                   value={form.title}
//                   onChange={handleChange}
//                   style={{ width: "100%", padding: 8, marginTop: 6 }}
//                 />
//               </label>
//               <label style={{ flex: "1 1 180px" }}>
//                 Type
//                 <input
//                   name="type"
//                   value={form.type}
//                   onChange={handleChange}
//                   style={{ width: "100%", padding: 8, marginTop: 6 }}
//                 />
//               </label>
//               <label style={{ flex: "1 1 180px" }}>
//                 Price
//                 <input
//                   name="price"
//                   value={form.price}
//                   onChange={handleChange}
//                   style={{ width: "100%", padding: 8, marginTop: 6 }}
//                 />
//               </label>
//             </div>

//             <div style={{ marginTop: 12 }}>
//               <button
//                 onClick={saveEdit}
//                 style={{ marginRight: 8, padding: "8px 12px", cursor: "pointer" }}
//               >
//                 Save
//               </button>
//               <button
//                 onClick={cancelEdit}
//                 style={{ padding: "8px 12px", cursor: "pointer" }}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
