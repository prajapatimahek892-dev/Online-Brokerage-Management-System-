// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// mongoose.connect("mongodb://127.0.0.1:27017/CarDB");

// const LoginSchema = new mongoose.Schema({
//   email: String,
//  password: String,
// }, { strict: false });

// const RegisterSchema = new mongoose.Schema({
//   username: String,
//   email: String,
//   password: String,
//   confirmPassword: String,
// });

// const BookingSchema = new mongoose.Schema({
//   car: String,
//   name: String,
//   email: String,
//   pickupDate: String,
//   dropoffDate: String,
//   pickupLocation: String,
//   dropoffLocation: String,
// });


//  const ModelLogin = mongoose.model("Login", LoginSchema);

// const ModelRegister = mongoose.model("Register", RegisterSchema);
// const ModelBooking = mongoose.model("Booking", BookingSchema);

// const app = express();
// app.use(cors());
// app.use(express.json());

// //login api
// app.post("/Login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // 1️⃣  check if user exists in Register collection
//     const user = await ModelRegister.findOne({ email: email });

//     if (!user) {
//       // not registered
//       return res.status(400).send("User not registered");
//     }

//     // 2️⃣  match password (plain text demo – real app should hash)
//     if (user.password !== password) {
//       return res.status(401).send("Invalid credentials");
//     }

//     // 3️⃣  optional: save a login record (if you want to keep the Login collection)
//     const modelLogin = new ModelLogin({ email, password });
//     await modelLogin.save();

//     res.send("success");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("user not register");
//   }
// });

// // Registration API
// app.post("/registration", async (req, res) => {
//   try {
//     const modelRegister = new ModelRegister(req.body);
//     await modelRegister.save();
//     res.send("success");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// // Get all bookings
// app.get("/booking", async (req, res) => {
//   try {
//     const all = await ModelBooking.find();
//     res.json(all);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// // Add booking
// app.post("/booking", async (req, res) => {
//   try {
//     const booking = new ModelBooking(req.body);
//     await booking.save();
//     res.send("success");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// // Update booking
// app.put("/booking/:id", async (req, res) => {
//   try {
//     await ModelBooking.findByIdAndUpdate(req.params.id, req.body);
//     res.send("updated");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// // Delete booking
// app.delete("/booking/:id", async (req, res) => {
//   try {
//     await ModelBooking.findByIdAndDelete(req.params.id);
//     res.send("deleted");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// // ===== USERS CRUD for Admin Panel =====

// // 👉 Get all registered users
// app.get("/users", async (req, res) => {
//   try {
//     const allUsers = await ModelRegister.find({}, { password: 0, confirmPassword: 0 });
//     res.json(allUsers);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error fetching users");
//   }
// });

// // 👉 Add a new user (optional – if admin can add directly)
// app.post("/users", async (req, res) => {
//   try {
//     const { username, email, password } = req.body;
//     const user = new ModelRegister({ username, email, password });
//     await user.save();
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error adding user");
//   }
// });

// // 👉 Update user by ID
// app.put("/users/:id", async (req, res) => {
//   try {
//     const { username, email } = req.body;
//     await ModelRegister.findByIdAndUpdate(req.params.id, { username, email });
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error updating user");
//   }
// });

// // 👉 Delete user by ID
// app.delete("/users/:id", async (req, res) => {
//   try {
//     await ModelRegister.findByIdAndDelete(req.params.id);
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error deleting user");
//   }
// });

// // ===== ADMIN BOOKING APIs =====

// // Get all bookings (admin)
// app.get("/admin/bookings", async (req, res) => {
//   try {
//     const allBookings = await ModelBooking.find();
//     res.json(allBookings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Failed to fetch bookings");
//   }
// });


// // Delete booking (admin)
// app.delete("/admin/bookings/:id", async (req, res) => {
//   try {
//     await ModelBooking.findByIdAndDelete(req.params.id);
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Failed to delete booking");
//   }
// });

// app.listen(5000, () => console.log("Server running at http://localhost:5000"));

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// mongoose.connect("mongodb://127.0.0.1:27017/CarDB");

// const LoginSchema = new mongoose.Schema({
//   email: String,
//   password: String,
// }, { strict: false });

// const RegisterSchema = new mongoose.Schema({
//   username: String,
//   email: String,
//   password: String,
//   confirmPassword: String,
// });

// const BookingSchema = new mongoose.Schema({
//   car: String,
//   name: String,
//   email: String,
//   pickupDate: String,
//   dropoffDate: String,
//   pickupLocation: String,
//   dropoffLocation: String,
// });

// // ✅ Car schema
// const CarSchema = new mongoose.Schema({
//   name: String,
//   desc: String,
//   img: String,
//   price: String,
// });

// const ModelLogin = mongoose.model("Login", LoginSchema);
// const ModelRegister = mongoose.model("Register", RegisterSchema);
// const ModelBooking = mongoose.model("Booking", BookingSchema);
// const ModelCar = mongoose.model("Car", CarSchema); // New

// const app = express();
// app.use(cors());
// app.use(express.json());

// // ================= Login API =================
// app.post("/Login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await ModelRegister.findOne({ email });
//     if (!user) return res.status(400).send("User not registered");
//     if (user.password !== password) return res.status(401).send("Invalid credentials");

//     const modelLogin = new ModelLogin({ email, password });
//     await modelLogin.save();
//     res.send("success");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("user not register");
//   }
// });

// // ================= Registration API =================
// app.post("/registration", async (req, res) => {
//   try {
//     const modelRegister = new ModelRegister(req.body);
//     await modelRegister.save();
//     res.send("success");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// // ================= Booking APIs =================
// app.get("/booking", async (req, res) => {
//   try {
//     const all = await ModelBooking.find();
//     res.json(all);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// app.post("/booking", async (req, res) => {
//   try {
//     const booking = new ModelBooking(req.body);
//     await booking.save();
//     res.send("success");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// app.put("/booking/:id", async (req, res) => {
//   try {
//     await ModelBooking.findByIdAndUpdate(req.params.id, req.body);
//     res.send("updated");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// app.delete("/booking/:id", async (req, res) => {
//   try {
//     await ModelBooking.findByIdAndDelete(req.params.id);
//     res.send("deleted");
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("fail");
//   }
// });

// // ================= Users CRUD =================
// app.get("/users", async (req, res) => {
//   try {
//     const allUsers = await ModelRegister.find({}, { password: 0, confirmPassword: 0 });
//     res.json(allUsers);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error fetching users");
//   }
// });

// app.post("/users", async (req, res) => {
//   try {
//     const { username, email, password } = req.body;
//     const user = new ModelRegister({ username, email, password });
//     await user.save();
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error adding user");
//   }
// });

// app.put("/users/:id", async (req, res) => {
//   try {
//     const { username, email } = req.body;
//     await ModelRegister.findByIdAndUpdate(req.params.id, { username, email });
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error updating user");
//   }
// });

// app.delete("/users/:id", async (req, res) => {
//   try {
//     await ModelRegister.findByIdAndDelete(req.params.id);
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error deleting user");
//   }
// });

// // ================= Admin Booking APIs =================
// app.get("/admin/bookings", async (req, res) => {
//   try {
//     const allBookings = await ModelBooking.find();
//     res.json(allBookings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Failed to fetch bookings");
//   }
// });

// app.delete("/admin/bookings/:id", async (req, res) => {
//   try {
//     await ModelBooking.findByIdAndDelete(req.params.id);
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Failed to delete booking");
//   }
// });

// // ================= Cars APIs =================

// // Get all cars
// app.get("/api/cars", async (req, res) => {
//   try {
//     const cars = await ModelCar.find();
//     res.json(cars);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error fetching cars");
//   }
// });

// // Add new car
// app.post("/api/cars", async (req, res) => {
//   try {
//     const car = new ModelCar(req.body);
//     await car.save();
//     res.json(car);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error adding car");
//   }
// });

// // Update car by ID
// app.put("/api/cars/:id", async (req, res) => {
//   try {
//     const updatedCar = await ModelCar.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.json(updatedCar);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error updating car");
//   }
// });

// // Delete car by ID
// app.delete("/api/cars/:id", async (req, res) => {
//   try {
//     await ModelCar.findByIdAndDelete(req.params.id);
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error deleting car");
//   }
// });

// app.listen(5000, () => console.log("Server running at http://localhost:5000"));

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

mongoose.connect("mongodb://127.0.0.1:27017/CarDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// ====== SCHEMAS ======
const LoginSchema = new mongoose.Schema({
  email: String,
  password: String,
}, { strict: false });

const RegisterSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  confirmPassword: String,
});

const BookingSchema = new mongoose.Schema({
  car: String,
  name: String,
  email: String,
  pickupDate: String,
  dropoffDate: String,
  pickupLocation: String,
  dropoffLocation: String,
});

// const CarSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   desc: { type: String, required: true },
//   img: { type: String, required: true },
//   price: { type: String, required: true },
// });
const CarSchema = new mongoose.Schema({
  name: String,
  desc: String,
  img: String,   // store URL path like "/bmw.jpg"
  price: String
});

// ====== MODELS ======
const ModelLogin = mongoose.model("Login", LoginSchema);
const ModelRegister = mongoose.model("Register", RegisterSchema);
const ModelBooking = mongoose.model("Booking", BookingSchema);
const Car = mongoose.model("Car", CarSchema);

// ====== APP SETUP ======
const app = express();
app.use(cors());
app.use(express.json());

// ====== LOGIN ======
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await ModelRegister.findOne({ email });
    if (!user) return res.status(400).send("User not registered");
    if (user.password !== password) return res.status(401).send("Invalid credentials");

    const loginRecord = new ModelLogin({ email, password });
    await loginRecord.save();

    res.send("success");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error logging in");
  }
});

// ====== REGISTRATION ======
app.post("/registration", async (req, res) => {
  try {
    const newUser = new ModelRegister(req.body);
    await newUser.save();
    res.send("success");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error registering");
  }
});

// ====== BOOKINGS ======
app.get("/booking", async (req, res) => {
  try {
    const bookings = await ModelBooking.find();
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching bookings");
  }
});

app.post("/booking", async (req, res) => {
  try {
    const booking = new ModelBooking(req.body);
    await booking.save();
    res.send("success");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding booking");
  }
});

app.put("/booking/:id", async (req, res) => {
  try {
    await ModelBooking.findByIdAndUpdate(req.params.id, req.body);
    res.send("updated");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating booking");
  }
});

app.delete("/booking/:id", async (req, res) => {
  try {
    await ModelBooking.findByIdAndDelete(req.params.id);
    res.send("deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting booking");
  }
});

// ====== USERS (ADMIN PANEL) ======
app.get("/users", async (req, res) => {
  try {
    const users = await ModelRegister.find({}, { password: 0, confirmPassword: 0 });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching users");
  }
});

app.post("/users", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = new ModelRegister({ username, email, password });
    await user.save();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding user");
  }
});

app.put("/users/:id", async (req, res) => {
  try {
    const { username, email } = req.body;
    await ModelRegister.findByIdAndUpdate(req.params.id, { username, email });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating user");
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    await ModelRegister.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting user");
  }
});

// ===== Cars API =====
app.get("/api/cars", async (req, res) => {
  try { const cars = await Car.find(); res.json(cars); } 
  catch (err) { res.status(500).json({ message: err.message }); }
});

app.post("/api/cars", async (req, res) => {
  const car = new Car(req.body);
  try { const newCar = await car.save(); res.status(201).json(newCar); } 
  catch (err) { res.status(400).json({ message: err.message }); }
});

app.put("/api/cars/:id", async (req, res) => {
  try { const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(updatedCar); } 
  catch (err) { res.status(400).json({ message: err.message }); }
});

app.delete("/api/cars/:id", async (req, res) => {
  try { await Car.findByIdAndDelete(req.params.id); res.json({ message: "Car deleted" }); } 
  catch (err) { res.status(500).json({ message: err.message }); }
});

// // ====== CARS API ======
// // GET all cars
// app.get("/api/cars", async (req, res) => {
//   try {
//     const cars = await Car.find();
//     res.json(cars);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // POST add new car
// app.post("/api/cars", async (req, res) => {
//   const { name, desc, img, price } = req.body;
//   const car = new Car({ name, desc, img, price });

//   try {
//     const newCar = await car.save();
//     res.status(201).json(newCar);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// // PUT update car
// app.put("/api/cars/:id", async (req, res) => {
//   try {
//     const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.json(updatedCar);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// // DELETE car
// app.delete("/api/cars/:id", async (req, res) => {
//   try {
//     await Car.findByIdAndDelete(req.params.id);
//     res.json({ message: "Car deleted" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// ====== START SERVER ======
app.listen(5000, () => console.log("Server running at http://localhost:5000"));
