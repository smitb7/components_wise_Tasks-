import CourseSession from "../models/CourseSession.js";


// CREATE SESSION
export const createSession = async (req, res) => {
  try {
    const {
      course,
      title,
      sessionDate,
      meetingLink,
    } = req.body;

    const session = await CourseSession.create({
      course,
      title,
      sessionDate,
      meetingLink,
    });

    res.status(201).json({
      message: "Session created successfully",
      session,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL SESSIONS
export const getSessions = async (req, res) => {
  try {
    const sessions = await CourseSession.find()
      .populate("course", "title")
      .sort({ sessionDate: 1 });

    res.status(200).json(sessions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET SINGLE SESSION
export const getSingleSession = async (req, res) => {
  try {
    const session = await CourseSession.findById(
      req.params.id
    ).populate("course", "title");

    if (!session) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    res.status(200).json(session);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE SESSION
export const deleteSession = async (req, res) => {
  try {
    const session = await CourseSession.findById(
      req.params.id
    );

    if (!session) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    await session.deleteOne();

    res.status(200).json({
      message: "Session deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};