const router = require("express").Router();
const { createCourse, getCourses } = require("../controllers/courseController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createCourse);
router.get("/", getCourses);

module.exports = router;