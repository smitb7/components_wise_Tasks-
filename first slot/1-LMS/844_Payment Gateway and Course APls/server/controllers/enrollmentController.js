const Enrollment = require("../models/Enrollment");

// ENROLL COURSE
exports.enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    const enrollment = await Enrollment.create({
      user: req.user.id,
      course: courseId,
    });

    res.status(201).json(enrollment);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET MY COURSES
exports.getMyCourses = async (req, res) => {
  try {
    const courses = await Enrollment.find({
      user: req.user.id,
    }).populate("course");

    res.json(courses);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};