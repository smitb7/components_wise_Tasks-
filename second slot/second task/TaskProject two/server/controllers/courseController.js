import Course from "../models/Course.js";


// GET ALL COURSES
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("category");

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// CREATE COURSE
export const createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      category,
    } = req.body;

    const course = await Course.create({
      title,
      description,
      price,
      category,
    });

    res.status(201).json({
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// TOGGLE COURSE STATUS
export const toggleCourseStatus = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    course.isActive = !course.isActive;

    await course.save();

    res.status(200).json({
      message: "Course status updated",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};