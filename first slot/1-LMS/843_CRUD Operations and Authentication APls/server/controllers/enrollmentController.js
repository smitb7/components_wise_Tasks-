// ENROLL
exports.enrollCourse = async (req, res) => {
    const { courseId } = req.body;
  
    const enrollment = await Enrollment.create({
      user: req.user.id,
      course: courseId,
    });
  
    res.json({
      message: "Enrolled successfully",
      enrollment,
    });
  };
  
  // GET  COURSES
  exports.getMyCourses = async (req, res) => {
    const courses = await Enrollment.find({
      user: req.user.id,
    }).populate("course");
  
    res.json(courses);
  };