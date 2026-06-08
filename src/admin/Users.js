import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

export default function Users() {
  const [users, setUsers] = useState([]);

  // Fetch users
  const fetchUsers = () => {
    axios
      .get("http://localhost:5000/api/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`);
      alert("User deleted successfully");
      fetchUsers(); // refresh list
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Failed to delete user");
    }
  };

  // ✅ Card style
  const cardStyle = (bgColor) => ({
    background: bgColor,
    color: "#000",
    borderRadius: "16px",
    padding: "18px 25px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "16px",
    fontWeight: "bold",
    lineHeight: "1.6",
    display: "flex",
    justifyContent: "space-between", // ✅ content left, button right
    alignItems: "center",
  });

  // ✅ Colors for alternating cards
  const colors = [
    "linear-gradient(135deg, #fddb92, #d1fdff)",
    "linear-gradient(135deg, #d4fc79, #96e6a1)",
    "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    "linear-gradient(135deg, #cfd9df, #e2ebf0)",
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#fff" }}>
      <Sidebar />
      <div
        style={{
          marginLeft: "220px",
          padding: "40px",
          width: "100%",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <h1
          style={{
            marginBottom: "30px",
            fontWeight: "700",
            color: "#333",
          }}
        >
          Users
        </h1>

        {users.map((u, index) => (
          <div key={u._id} style={cardStyle(colors[index % colors.length])}>
            <div>
              <p><strong>ID:</strong> {index + 1}</p>
              <p><strong>Name:</strong> {u.name}</p>
              <p><strong>Email:</strong> {u.email}</p>
            </div>

            <button
              style={{
                background: "red",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
              onClick={() => deleteUser(u._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Sidebar from "./Sidebar";

// export default function Users() {
//   const [users, setUsers] = useState([]);

//   // Fetch all users from backend
//   const fetchUsers = () => {
//     axios
//       .get("http://localhost:5000/api/users")
//       .then((res) => setUsers(res.data))
//       .catch((err) => console.error("Error fetching users:", err));
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // ✅ Delete user function
//   const deleteUser = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this user?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/users/${id}`);
//       alert("User deleted successfully");
//       fetchUsers(); // refresh user list
//     } catch (err) {
//       console.error("Error deleting user:", err);
//       alert("Failed to delete user");
//     }
//   };

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
//         <h1>Users</h1>
//         <table
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             marginTop: "20px",
//           }}
//         >
//           <thead>
//             <tr>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>ID</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((u, index) => (
//               <tr key={u._id}>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {index + 1}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {u.name}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {u.email}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   <button
//                     style={{
//                       background: "red",
//                       color: "#fff",
//                       border: "none",
//                       padding: "5px 10px",
//                       cursor: "pointer",
//                       borderRadius: "4px",
//                     }}
//                     onClick={() => deleteUser(u._id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Sidebar from "./Sidebar";

// export default function Users() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     // Fetch all users from backend
//     axios
//       .get("http://localhost:5000/api/users")
//       .then((res) => setUsers(res.data))
//       .catch((err) => console.error("Error fetching users:", err));
//   }, []);

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
//         <h1>Users</h1>
//         <table
//           style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}
//         >
//           <thead>
//             <tr>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>ID</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((u, index) => (
//               <tr key={u._id}>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>{index + 1}</td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>{u.name}</td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>{u.email}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
