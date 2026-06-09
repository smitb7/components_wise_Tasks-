import mongoose from "mongoose";
import Course from "./Course.js";

const enrollmentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);


// MONGODB TRIGGER LOGIC
// Automatically update enrolledStudentsCount

enrollmentSchema.post("save", async function () {
  await Course.findByIdAndUpdate(this.course, {
    $inc: {
      enrolledStudentsCount: 1,
    },
  });
});

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);

export default Enrollment;