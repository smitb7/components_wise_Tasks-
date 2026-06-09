import Order from "../models/Order.js";
import { io } from "../server.js";

// CREATE ORDER
export const createOrder = async (req, res) => {
  try {
    const { studentId, courseId, amount } = req.body;

    const order = await Order.create({
      student: studentId,
      course: courseId,
      amount,
    });

    // SOCKET EVENT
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

// GET ALL ORDERS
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

// GET SINGLE ORDER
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

// MARK ORDER AS PAID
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

    // SOCKET EVENT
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