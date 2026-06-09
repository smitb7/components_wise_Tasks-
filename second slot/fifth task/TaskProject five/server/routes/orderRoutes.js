import express from "express";

import {
  createOrder,
  createRazorpayOrder,
  verifyPayment,
  razorpayWebhook,
  getOrders,
  getSingleOrder,
  markOrderPaid,
  getOrderAnalytics,
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* =========================
   PAYMENT ROUTES
========================= */

router.post(
  "/create-razorpay-order",
  protect,
  authorizeRoles("student", "admin"),
  createRazorpayOrder
);

router.post(
  "/verify-payment",
  protect,
  authorizeRoles("student", "admin"),
  verifyPayment
);

router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  razorpayWebhook
);

/* =========================
   ADMIN ORDER ROUTES
========================= */

router.get(
  "/analytics",
  protect,
  authorizeRoles("admin"),
  getOrderAnalytics
);

router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createOrder
);

router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  getOrders
);

router.get(
  "/:id",
  protect,
  authorizeRoles("admin"),
  getSingleOrder
);

router.patch(
  "/:id/pay",
  protect,
  authorizeRoles("admin"),
  markOrderPaid
);

export default router;