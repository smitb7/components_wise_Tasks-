const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));

app.listen(process.env.PORT, () =>
  console.log("Server running on port 8080")
);





//testing API's 

// POST - http://localhost:8080/api/auth/register    (with data)
// POST http://localhost:8080/api/auth/login   (email,pass)
// GET http://localhost:8080/api/courses     (Get all courses)
// POST http://localhost:8080/api/courses     (protected - headers)
