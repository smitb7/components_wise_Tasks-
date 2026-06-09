import express from "express";

import {
  getCourses,
  createCourse,
  toggleCourseStatus,
} from "../controllers/courseController.js";

const router = express.Router();

router.get("/", getCourses);

router.post("/", createCourse);

router.patch("/:id/toggle", toggleCourseStatus);

export default router;