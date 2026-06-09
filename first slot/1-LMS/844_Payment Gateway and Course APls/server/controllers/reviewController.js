const Review = require("../models/Review");

// Add Review
exports.addReview = async (req, res) => {
  try {
    const { courseId, rating, comment } = req.body;

    const review = await Review.create({
      user: req.user.id,
      course: courseId,
      rating,
      comment,
    });

    res.json(review);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Reviews
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      course: req.params.courseId,
    }).populate("user", "name");

    res.json(reviews);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};