// Task no - 850

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";


//  routes imports
import authRoutes from "./routes/authRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// routes in use
app.use("/api/auth", authRoutes);
//enrollments
app.use("/api/enrollments", enrollmentRoutes);
//admin
app.use("/api/admin", adminRoutes);
// feedbacks 
app.use("/api/feedbacks", feedbackRoutes);
// order routes
app.use("/api/orders", orderRoutes);
//courses
app.use("/api/courses", courseRoutes);
// categoryRoutes
app.use("/api/categories", categoryRoutes);

// app.get("/", (req, res) => {
//   res.send("API Running...");
// });

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});





// from tommorrow  continue from the testing order


// Integrated dynamic sorting with SQL, set up user role/permission middleware, implemented RBAC (Role-Based Access Control) for admins, and built schemas for enrollments