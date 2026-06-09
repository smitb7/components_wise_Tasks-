import cron from "node-cron";
import Enrollment from "../models/Enrollment.js";

const startCourseReminder = () => {
  // Runs every day at 9:00 AM

  cron.schedule("* * * * *", async () => {
    try {
      console.log(
        "Running Course Reminder Job..."
      );

      const enrollments =
        await Enrollment.find()
          .populate("student", "name email")
          .populate("course", "title");

      enrollments.forEach((enrollment) => {
        console.log(
          `Reminder sent to ${enrollment.student.name} (${enrollment.student.email}) for course ${enrollment.course.title}`
        );
      });
    } catch (error) {
      console.log(
        "Reminder Job Error:",
        error.message
      );
    }
  });

  console.log(
    "Course Reminder Scheduler Started"
  );
};

export default startCourseReminder;