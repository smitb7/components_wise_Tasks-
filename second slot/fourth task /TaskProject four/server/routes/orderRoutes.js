import express from "express";

import {
  createOrder,
  getOrders,
  getSingleOrder,
  markOrderPaid
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);

router.get("/", getOrders);

router.get("/:id", getSingleOrder);

router.patch("/:id/pay", markOrderPaid);

export default router;