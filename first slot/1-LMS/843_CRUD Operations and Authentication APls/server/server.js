const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// load env
dotenv.config();

// create app
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// DB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Database connected"))
  .catch((err) => console.log(err));

// routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/enrollments", require("./routes/enrollmentRoutes"));

// test route
app.get("/", (req, res) => {
  res.send("Task 4 Server Running ✅");
});

// PORT
const PORT = process.env.PORT || 8080;

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});





// Testing api's

// AUTH APIs


// POST http://localhost:8080/api/auth/register
// Register new user

// POST http://localhost:8080/api/auth/login
// Login user (returns JWT token)



//  COURSE API's


// GET http://localhost:8080/api/courses
//  Get all courses

// POST http://localhost:8080/api/courses
// Create new course (Protected)

// PUT http://localhost:8080/api/courses/:id
// Update course (Protected)

// DELETE http://localhost:8080/api/courses/:id
//  Delete course (Protected)



//  ENROLLMENT APIs


// POST http://localhost:8080/api/enrollments
// Enroll in a course (Protected)

// GET http://localhost:8080/api/enrollments/my
//  Get logged-in user's courses (Protected)