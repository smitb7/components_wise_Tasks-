import express from "express";

import {
  createSession,
  getSessions,
  getSingleSession,
  deleteSession,
} from "../controllers/courseSessionController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();


// PUBLIC
router.get("/", getSessions);

router.get("/:id", getSingleSession);


// ADMIN ONLY
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createSession
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteSession
);

export default router;