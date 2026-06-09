// CREATE
exports.createCourse = async (req, res) => {
    const course = await Course.create(req.body);
    res.json(course);
  };
  
  // READ
  exports.getCourses = async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
  };
  
  // UPDATE
  exports.updateCourse = async (req, res) => {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(course);
  };
  
  // DELETE
  exports.deleteCourse = async (req, res) => {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  };