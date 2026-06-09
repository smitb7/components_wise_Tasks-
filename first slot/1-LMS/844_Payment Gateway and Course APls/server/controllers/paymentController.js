const razorpay = require("../config/razorpay");
const crypto = require("crypto");
const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const options = {
      amount: course.price * 100,
      currency: "INR",
      receipt: `receipt_${courseId}`,
    };

    const order = await razorpay.orders.create(options);

    res.json({ order, course });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Verify Payment
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      courseId,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Invalid payment" });
    }

    const enrollment = await Enrollment.create({
      user: req.user.id,
      course: courseId,
    });

    res.json({
      message: "Payment successful & enrolled",
      enrollment,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};