import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import http from "http";
import { Server } from "socket.io";

// Routes
import authRoutes from "./routes/authRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import courseSessionRoutes from "./routes/courseSessionRoutes.js";

// Utilities
import startCourseReminder from "./utils/courseReminder.js";

dotenv.config();

const app = express();

/* =========================
   DATABASE CONNECTION
========================= */

connectDB();

/* =========================
   MIDDLEWARES
========================= */

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

/* =========================
   SOCKET.IO SETUP
========================= */

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
  },
});

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

/* =========================
   API ROUTES
========================= */

app.use("/api/auth", authRoutes);

app.use("/api/enrollments", enrollmentRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/feedbacks", feedbackRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/sessions", courseSessionRoutes);

/* =========================
   COURSE REMINDERS
========================= */

startCourseReminder();

/* =========================
   SERVER START
========================= */

const PORT = process.env.PORT || 8000;

server.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
  console.log(`Socket.IO server active`);
});