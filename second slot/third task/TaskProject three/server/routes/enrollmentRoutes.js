import express from "express";

import {
  enrollStudent,
  getEnrollments,
} from "../controllers/enrollmentController.js";

const router = express.Router();

router.post("/", enrollStudent);

router.get("/", getEnrollments);

export default router;