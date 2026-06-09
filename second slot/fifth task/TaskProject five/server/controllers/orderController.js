import crypto from "crypto";
import Order from "../models/Order.js";
import Enrollment from "../models/Enrollment.js";
import razorpay from "../services/razorpayService.js";
import { io } from "../server.js";

const ensureEnrollment = async (order) => {
  const existing = await Enrollment.findOne({
    student: order.student,
    course: order.course,
  });

  if (existing) {
    return existing;
  }

  const enrollment = await Enrollment.create({
    student: order.student,
    course: order.course,
  });

  io.emit("newEnrollment", enrollment);

  return enrollment;
};

/* ==========================================
   CREATE NORMAL ORDER
========================================== */

export const createOrder = async (req, res) => {
  try {
    const { studentId, courseId, amount } = req.body;

    const order = await Order.create({
      student: studentId,
      course: courseId,
      amount,
    });

    io.emit("newOrder", order);

    res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ==========================================
   CREATE RAZORPAY ORDER
========================================== */

export const createRazorpayOrder = async (req, res) => {
  try {
    const { studentId, courseId, amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const razorpayOrder = await razorpay.orders.create(options);

    const order = await Order.create({
      student: studentId,
      course: courseId,
      amount,
      razorpayOrderId: razorpayOrder.id,
    });

    io.emit("newOrder", order);

    res.status(201).json({
      success: true,
      order,
      razorpayOrder,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ==========================================
   VERIFY PAYMENT
========================================== */

export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (!isAuthentic) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    const order = await Order.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = "completed";
    order.razorpayPaymentId = razorpay_payment_id;

    await order.save();

    await ensureEnrollment(order);

    io.emit("orderPaid", order);

    res.status(200).json({
      success: true,
      message: "Payment successful",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ==========================================
   RAZORPAY WEBHOOK
========================================== */

export const razorpayWebhook = async (req, res) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

    const signature = req.headers["x-razorpay-signature"];

    const payload = Buffer.isBuffer(req.body)
      ? req.body.toString("utf8")
      : JSON.stringify(req.body);

    const generatedSignature = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    if (generatedSignature !== signature) {
      return res.status(400).json({
        message: "Invalid webhook signature",
      });
    }

    const event = req.body.event;

    if (event === "payment.captured") {
      console.log("Payment Captured Successfully");
    }

    if (event === "payment.failed") {
      console.log("Payment Failed");
    }

    res.status(200).json({
      success: true,
      received: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ==========================================
   ORDER ANALYTICS
========================================== */

export const getOrderAnalytics = async (req, res) => {
  try {
    const orders = await Order.find();

    const totalRevenue = orders
      .filter((o) => o.status === "completed")
      .reduce((sum, order) => sum + order.amount, 0);

    const completedPayments = orders.filter(
      (o) => o.status === "completed"
    ).length;

    const failedPayments = orders.filter(
      (o) => o.status === "failed"
    ).length;

    const pendingPayments = orders.filter(
      (o) => o.status === "pending"
    ).length;

    res.status(200).json({
      totalRevenue,
      totalOrders: orders.length,
      completedPayments,
      failedPayments,
      pendingPayments,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ==========================================
   GET ALL ORDERS
========================================== */

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("student", "name email")
      .populate("course", "title");

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ==========================================
   GET SINGLE ORDER
========================================== */

export const getSingleOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("student", "name email")
      .populate("course", "title");

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ==========================================
   MANUAL PAYMENT
========================================== */

export const markOrderPaid = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = "completed";

    await order.save();

    await ensureEnrollment(order);

    io.emit("orderPaid", order);

    res.status(200).json({
      message: "Payment completed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};