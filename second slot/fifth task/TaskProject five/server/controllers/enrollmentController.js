import Enrollment from "../models/Enrollment.js";
import { io } from "../server.js";

// ENROLL STUDENT
export const enrollStudent = async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    const alreadyEnrolled = await Enrollment.findOne({
      student: studentId,
      course: courseId,
    });

    if (alreadyEnrolled) {
      return res.status(400).json({
        message: "Student already enrolled",
      });
    }

    const enrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
    });

    io.emit("newEnrollment", enrollment);

    res.status(201).json({
      message: "Enrollment successful",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// VIEW ALL ENROLLMENTS
export const getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("student", "name email role")
      .populate("course");

    res.status(200).json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// VIEW LOGGED-IN STUDENT ENROLLMENTS
export const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user._id,
    })
      .populate("student", "name email role")
      .populate("course", "title description price");

    const mapped = enrollments.map((item) => ({
      ...item.toObject(),
      status: "enrolled",
    }));

    res.status(200).json(mapped);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};