import express from "express";

import {
  createAdmin,
  getAdmins,
  updateAdminPermissions,
  deleteAdmin,
} from "../controllers/adminController.js";

const router = express.Router();

router.post("/", createAdmin);

router.get("/", getAdmins);

router.put("/:id", updateAdminPermissions);

router.delete("/:id", deleteAdmin);

export default router;