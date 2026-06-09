import express from "express";

import {
  getStudents,
  getSingleStudent,
} from "../controllers/adminController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/students",
  protect,
  authorizeRoles("admin"),
  getStudents
);

router.get(
  "/students/:id",
  protect,
  authorizeRoles("admin"),
  getSingleStudent
);

export default router;