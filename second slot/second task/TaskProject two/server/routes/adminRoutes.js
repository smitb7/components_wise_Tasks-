import express from "express";

import {
  getStudents,
  getSingleStudent,
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/students", getStudents);

router.get("/students/:id", getSingleStudent);

export default router;