const express = require("express");
const router = express.Router();

const {
  createCourse,
  getCourses,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

const { protect } = require("../middleware/authMiddleware");

// routes
router.post("/", protect, createCourse);     // create course
router.get("/", getCourses);                 // get all courses
router.put("/:id", protect, updateCourse);  // update course
router.delete("/:id", protect, deleteCourse); // delete course

module.exports = router;