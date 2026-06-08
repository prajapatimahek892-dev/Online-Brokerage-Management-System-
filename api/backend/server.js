// =================== IMPORTS ===================
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer"; // ✅ NEW
import path from "path";     // ✅ NEW
import fs from "fs";        // ✅ NEW

const app = express();
app.use(cors());
app.use(express.json());


// ✅ Ensure uploads folder exists
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

// ✅ Serve static images (accessible via http://localhost:5000/uploads/filename.jpg)
app.use("/uploads/b1.jpg", express.static("uploads"));




// =================== MongoDB Connection ===================
const MONGO_URI = "mongodb://127.0.0.1:27017/homebrokersystemDB";
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// =================== JWT Secret ===========================
const SECRET_KEY = "your_secret_key";

// =================== Schemas & Models =====================
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

const propertySchema = new mongoose.Schema({
  title: String,
  type: String,
  price: Number,
  address: String,
  description: String,
  imageUrl: String,
});

const bookingSchema = new mongoose.Schema({
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Property" },
  name: String,
  email: String,
  contact: String,
  date: String,
  guests: Number,
});

const messageSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Property", default: null },
  createdAt: { type: Date, default: Date.now },
});

// ✅ Models
const User = mongoose.model("User", userSchema);
const Property = mongoose.model("Property", propertySchema);
const Booking = mongoose.model("Booking", bookingSchema);
const Message = mongoose.model("Message", messageSchema);

// =================== Seed Sample Properties ===================
const seedProperties = async () => {
  const count = await Property.countDocuments();
  if (count === 0) {
    await Property.insertMany([
      {
        title: "Modern Family Home",
        type: "House",
        price: 550000,
        address: "123 Elm Street, Springfield, IL",
        description: "4-bedroom home with a large backyard and modern features.",
        imageUrl: "b1.jpg",
      },
      {
        title: "Luxury Condo",
        type: "Condo",
        price: 750000,
        address: "456 Ocean Ave, Miami, FL",
        description: "Oceanfront condo with 2 bedrooms and stunning views.",
        imageUrl: "b4.jpg",
      },
      {
        title: "Skyline Towers",
        type: "Apartment",
        price: 320000,
        address: "789 Pine Road, Asheville, NC",
        description: "Charming 2-bedroom cottage in a peaceful neighborhood.",
        imageUrl: "b2.jpg",
      },
      {
        title: "Colonial Modern Duplex",
        type: "Duplex",
        price: 320000,
        address: "89 Oak Lane, Rivertown, CA 90210",
        description: "Modern 3-Bedroom Duplex with Private Terrace and Spacious Living Area.",
        imageUrl: "b3.jpg",
      },
    ]);
    console.log("🌱 Sample properties added to DB");
  }
};
seedProperties();

// =================== AUTH ROUTES ===========================
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed });
    await user.save();
    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error registering user", error: err.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "Error logging in" });
  }
});

// =================== USERS ===================
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find({}, "name email");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error while fetching users" });
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user" });
  }
});

// =================== PROPERTY CRUD API ===================
app.get("/api/properties", async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/api/properties/:id", async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });
    res.json(property);
  } catch (err) {
    res.status(400).json({ message: "Invalid property ID" });
  }
});

app.post("/api/properties", async (req, res) => {
  try {
    const property = new Property(req.body);
    const newProperty = await property.save();
    res.status(201).json(newProperty);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put("/api/properties/:id", async (req, res) => {
  try {
    const updatedProperty = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedProperty);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/api/properties/:id", async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: "Property deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =================== BOOKINGS ===================

app.get("/bookings", async (req, res) => {
  const all = await Booking.find().populate("propertyId");
  res.json(all);
});

app.delete("/bookings/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await Booking.findByIdAndDelete(id);
    res.status(200).json({ message: "Booking deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== BOOKINGS API ===================
app.get("/api/bookings", async (req, res) => {
  const all = await Booking.find().populate("propertyId");
  res.json(all);
});

app.get("/api/bookings/:propertyId", async (req, res) => {
  const list = await Booking.find({ propertyId: req.params.propertyId });
  res.json(list);
});

app.post("/api/bookings", async (req, res) => {
  const { name, email, contact, date, guests, propertyId } = req.body;
  const newBooking = new Booking({ name, email, contact, date, guests, propertyId });
  await newBooking.save();
  res.status(201).json(newBooking);
});

app.put("/api/bookings/:id", async (req, res) => {
  const updated = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete("/api/bookings/:id", async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking deleted" });
});
// =================== CONTACT & MESSAGES ===================
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message, propertyId } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ message: "All fields required" });

    const newMsg = new Message({ name, email, message, ...(propertyId ? { propertyId } : {}) });
    await newMsg.save();
    res.status(201).json({ message: "Message sent successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error saving message" });
  }
});

app.get("/api/messages", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Error fetching messages" });
  }
});

app.delete("/api/messages/:id", async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting message" });
  }
});

// =================== DASHBOARD ===================
app.get("/api/dashboard", async (req, res) => {
  try {
    const [userCount, propertyCount, bookingCount, messageCount] = await Promise.all([
      User.countDocuments(),
      Property.countDocuments(),
      Booking.countDocuments(),
      Message.countDocuments(),
    ]);

    res.json({ users: userCount, properties: propertyCount, bookings: bookingCount, messages: messageCount });
  } catch (err) {
    res.status(500).json({ message: "Error fetching dashboard stats" });
  }
});

// =================== START SERVER ===================
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));


