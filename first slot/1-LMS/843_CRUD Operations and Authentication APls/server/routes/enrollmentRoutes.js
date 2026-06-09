const express = require("express");

const router = express.Router();

const {
  enrollCourse,
  getMyCourses,
} = require("../controllers/enrollmentController");

const { protect } = require("../middleware/authMiddleware");

// routes
router.post("/", protect, enrollCourse);
router.get("/my", protect, getMyCourses);

module.exports = router;