const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// load env variables
dotenv.config();

// create express app
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Database connected successfully...!"))
  .catch((err) => console.log(err));

// routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/enrollments", require("./routes/enrollmentRoutes"));
app.use("/api/payment", require("./routes/paymentRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));

// test route
app.get("/", (req, res) => {
  res.send("Task 5 Server Running 🚀");
});

// port
const PORT = process.env.PORT || 8080;

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});





// Api's testing (You can test directly frome here)


// AUTH APIs


// POST http://localhost:8080/api/auth/register
//  Register new user

// POST http://localhost:8080/api/auth/login
// Login user (returns JWT token)



// COURSE APIs


// GET http://localhost:8080/api/courses
//  Get all available courses

// POST http://localhost:8080/api/courses
// Create new course (Protected)

// PUT http://localhost:8080/api/courses/:id
// Update course details (Protected)

// DELETE http://localhost:8080/api/courses/:id
//  Delete course (Protected)



//  ENROLLMENT APIs


// POST http://localhost:8080/api/enrollments
//  Enroll user in a course (Protected)

// GET http://localhost:8080/api/enrollments/my
// Get logged-in user's enrolled courses (Protected)



// PAYMENT APIs (RAZORPAY)


// POST http://localhost:8080/api/payment/create-order
//  Create Razorpay order for a course (Protected)

// POST http://localhost:8080/api/payment/verify
//  Verify payment & confirm enrollment (Protected)



//  REVIEW APIs


// POST http://localhost:8080/api/reviews
//  Add review for a course (Protected)

// GET http://localhost:8080/api/reviews/:courseId
//  Get all reviews of a course