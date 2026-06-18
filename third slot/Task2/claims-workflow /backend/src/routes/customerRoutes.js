import express from "express";

import {
  createCustomer,
  getCustomers,
  getCustomerClaims,
} from "../controllers/customerController.js";

const router = express.Router();

router.post("/", createCustomer);

router.get("/", getCustomers);

router.get(
  "/:customerId/claims",
  getCustomerClaims
);

export default router;

