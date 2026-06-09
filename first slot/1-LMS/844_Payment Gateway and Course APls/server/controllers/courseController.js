const Course = require("../models/Course");

// CREATE COURSE
exports.createCourse = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    const course = await Course.create({
      title,
      description,
      price,
      createdBy: req.user.id,
    });

    res.status(201).json(course);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL COURSES
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("createdBy", "name");

    res.json(courses);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE COURSE
exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(course);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE COURSE
exports.deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);

    res.json({ message: "Course deleted" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};