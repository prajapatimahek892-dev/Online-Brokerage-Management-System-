import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

export default function Messages() {
  const [messages, setMessages] = useState([]);

  // Fetch messages
  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/messages");
      setMessages(res.data);
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Delete message
  const deleteMessage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/messages/${id}`);
      alert("Message deleted successfully");
      fetchMessages(); // refresh list
    } catch (err) {
      console.error("Error deleting message:", err);
      alert("Failed to delete message");
    }
  };

  // Card style
  const cardStyle = (bgColor) => ({
    background: bgColor,
    color: "#000",
    borderRadius: "25px",
    padding: "30px 40px",
    marginBottom: "30px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
    fontFamily: "'Poppins', sans-serif",
    fontWeight: "bold",
    fontSize: "18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "20px", // spacing between fields and button
  });

  const hoverEffect = (e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.35)";
  };

  const removeHover = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.25)";
  };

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
          padding: "50px",
          width: "100%",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <h1 style={{ marginBottom: "40px", fontWeight: "bold", color: "#333", fontSize: "28px" }}>
          Messages
        </h1>

        {messages.map((m, index) => (
          <div
            key={m._id}
            style={cardStyle(colors[index % colors.length])}
            onMouseEnter={hoverEffect}
            onMouseLeave={removeHover}
          >
            <div style={{ lineHeight: "2.2" }}>
              <p>Name: {m.name}</p>
              <p>Email: {m.email}</p>
              <p>Message: {m.message}</p>
            </div>
            <button
              style={{
                background: "red",
                color: "#fff",
                border: "none",
                padding: "12px 20px",
                borderRadius: "10px",
                fontWeight: "bold",
                fontSize: "16px",
                cursor: "pointer",
                height: "fit-content",
              }}
              onClick={() => deleteMessage(m._id)}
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
// import Sidebar from "./Sidebar";

// export default function Messages() {
//   const [messages, setMessages] = useState([]);

//   // Fetch messages from backend
//   useEffect(() => {
//     const fetchMessages = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/messages");
//         const data = await res.json();
//         setMessages(data);
//       } catch (err) {
//         console.error("Error fetching messages:", err);
//       }
//     };
//     fetchMessages();
//   }, []);

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
//         <h1>Messages</h1>
//         <table
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             marginTop: "20px",
//           }}
//         >
//           <thead>
//             <tr>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>#</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Message</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {messages.map((m, index) => (
//               <tr key={m._id}>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {index + 1}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {m.name}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {m.email}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {m.message}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {new Date(m.createdAt).toLocaleString()}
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
// import Sidebar from "./Sidebar";

// export default function Messages() {
//   const [messages, setMessages] = useState([]);

//   // Fetch messages from backend
//   useEffect(() => {
//     const fetchMessages = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/messages");
//         const data = await res.json();
//         setMessages(data);
//       } catch (err) {
//         console.error("Error fetching messages:", err);
//       }
//     };
//     fetchMessages();
//   }, []);

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
//         <h1>Messages</h1>
//         <table
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             marginTop: "20px",
//           }}
//         >
//           <thead>
//             <tr>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>#</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
//               <th style={{ border: "1px solid #ccc", padding: "10px" }}>Message</th>
//             </tr>
//           </thead>
//           <tbody>
//             {messages.map((m, index) => (
//               <tr key={m._id}>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {index + 1}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {m.name}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {m.email}
//                 </td>
//                 <td style={{ border: "1px solid #ccc", padding: "10px" }}>
//                   {m.message}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
