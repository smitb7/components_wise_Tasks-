import express from "express";

import {
  getCourses,
  createCourse,
  toggleCourseStatus,
} from "../controllers/courseController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getCourses);

router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createCourse
);

router.patch(
  "/:id/toggle",
  protect,
  authorizeRoles("admin"),
  toggleCourseStatus
);

export default router;