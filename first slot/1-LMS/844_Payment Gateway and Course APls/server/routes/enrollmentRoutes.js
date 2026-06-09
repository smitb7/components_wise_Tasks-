const express = require("express");
const router = express.Router();

const {
  enrollCourse,
  getMyCourses,
} = require("../controllers/enrollmentController");

const { protect } = require("../middleware/authMiddleware");

// routes
router.post("/", protect, enrollCourse);   // enroll in course
router.get("/my", protect, getMyCourses); // get my courses

module.exports = router;