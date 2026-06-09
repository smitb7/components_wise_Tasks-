import express from "express";

import {
  enrollStudent,
  getEnrollments,
  getMyEnrollments,
} from "../controllers/enrollmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", enrollStudent);

router.get("/", getEnrollments);

router.get("/me", protect, getMyEnrollments);

export default router;