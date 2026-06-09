import mongoose from "mongoose";

const courseSessionSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    sessionDate: {
      type: Date,
      required: true,
    },

    meetingLink: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "CourseSession",
  courseSessionSchema
);