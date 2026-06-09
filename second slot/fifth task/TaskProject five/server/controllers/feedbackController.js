import Feedback from "../models/Feedback.js";


// CREATE FEEDBACK
export const createFeedback = async (req, res) => {
  try {
    const { studentId, courseId, comment, rating } = req.body;

    const feedback = await Feedback.create({
      student: studentId,
      course: courseId,
      comment,
      rating,
    });

    res.status(201).json({
      message: "Feedback added successfully",
      feedback,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL FEEDBACKS
export const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("student", "name email")
      .populate("course", "title");

    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};