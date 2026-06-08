import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors());
app.use(express.json());

const SECRET_KEY = "your_secret_key"; // for JWT

// ===== In-memory storage =====
let users = [];
let properties = [
  { id: 0, title: "Modern Family Home", type: "House", price: 550000, address: "123 Elm Street, Springfield, IL", description: "4-bedroom home with a large backyard and modern features.", imageUrl: "b1.jpg" },
  { id: 1, title: "Luxury Condo", type: "Condo", price: 750000, address: "456 Ocean Ave, Miami, FL", description: "Oceanfront condo with 2 bedrooms and stunning views.", imageUrl: "b4.jpg" },
  { id: 2, title: "Skyline Towers", type: "Apartment", price: 320000, address: "789 Pine Road, Asheville, NC", description: "Charming 2-bedroom cottage in a peaceful neighborhood.", imageUrl: "b2.jpg" },
  { id: 3, title: "Colonial Modern Duplex", type: "Duplex", price: 320000, address: "89 Oak Lane, Rivertown, CA 90210", description: "Modern 3-Bedroom Duplex with Private Terrace and Spacious Living Area.", imageUrl: "b3.jpg" },
  { id: 4, title: "Heritage Craftsman", type: "House", price: 320000, address: "77 Willow Park Road, Fairview, FL 33001", description: "Elegant 3-Bedroom Craftsman Home with Timeless Architecture.", imageUrl: "b6.jpg" },
  { id: 5, title: "Classic Studio Apartment", type: "Studio", price: 320000, address: "45 Rosewood Avenue, Springfield, IL 62704", description: "Bright and Airy Studio Ideal for Single Living or a Starter Home.", imageUrl: "b5.jpg" },
  { id: 6, title: "Luxury Villa", type: "Villa", price: 1200000, address: "12 Palm Beach Road, Malibu, CA", description: "Exclusive 5-Bedroom Villa with private pool and sea view.", imageUrl: "villa.jpg" },
  { id: 7, title: "Penthouse Suite", type: "Penthouse", price: 950000, address: "500 Downtown Ave, New York, NY", description: "Stylish penthouse with skyline views and modern interiors.", imageUrl: "penthouse.jpg" },
  { id: 8, title: "Farmhouse Retreat", type: "Farmhouse", price: 480000, address: "77 Greenfield Road, Dallas, TX", description: "Rustic farmhouse with open land, ideal for peaceful living.", imageUrl: "farmhouse.jpg" },
];

// ===== Bookings storage =====
let bookings = []; // each { id, propertyId, name, email, contact, date, guests }

// ---------------- REGISTER ----------------
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields required" });

  const existingUser = users.find((u) => u.email === email);
  if (existingUser)
    return res.status(400).json({ message: "Email already registered" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = { id: users.length + 1, name, email, password: hashedPassword };
  users.push(user);
  res.json({ message: "User registered successfully" });
});

// ---------------- LOGIN ----------------
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "All fields required" });

  const user = users.find((u) => u.email === email);
  if (!user) return res.status(400).json({ message: "Invalid email or password" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, {
    expiresIn: "1h",
  });
  res.json({ message: "Login successful", token });
});

// ---------------- PROPERTIES ----------------
app.get("/properties", (req, res) => {
  res.json(properties);
});

app.get("/properties/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const property = properties.find((p) => p.id === id);
  if (!property) return res.status(404).json({ message: "Property not found" });
  res.json(property);
});

// ---------------- CONTACT ----------------
app.post("/contact", (req, res) => {
  const { name, email, message, propertyId } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ message: "All fields required" });

  console.log(`Contact Message for Property ${propertyId}: ${name} (${email}) says: ${message}`);
  res.json({ message: "Message sent successfully" });
});

// ======================================================================
// BOOKINGS API
// ======================================================================

// Get all bookings
app.get("/bookings", (req, res) => {
  res.json(bookings);
});

// Get bookings for a property
app.get("/bookings/:propertyId", (req, res) => {
  const propertyId = parseInt(req.params.propertyId);
  const propertyBookings = bookings.filter(b => b.propertyId === propertyId);
  res.json(propertyBookings);
});

// Create a new booking
app.post("/bookings", (req, res) => {
  const { name, email, contact, date, guests, propertyId } = req.body;
  if (!name || !email || !contact || !date || !guests || propertyId === undefined) {
    return res.status(400).json({ message: "All booking fields required" });
  }

  const newBooking = {
    id: bookings.length ? bookings[bookings.length - 1].id + 1 : 1,
    propertyId: parseInt(propertyId),
    name,
    email,
    contact,
    date,
    guests,
  };
  bookings.push(newBooking);
  res.json(newBooking);
});

// Update booking
app.put("/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = bookings.findIndex(b => b.id === id);
  if (index !== -1) {
    bookings[index] = { ...bookings[index], ...req.body };
    res.json(bookings[index]);
  } else {
    res.status(404).json({ error: "Booking not found" });
  }
});

// Delete booking
app.delete("/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  bookings = bookings.filter(b => b.id !== id);
  res.json({ message: "Booking deleted" });
});

// ======================================================================
app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
