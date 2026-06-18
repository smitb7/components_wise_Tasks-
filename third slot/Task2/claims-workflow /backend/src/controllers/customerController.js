import express from "express";
import Customer from "../models/Customer.js";
import Claim from "../models/Claim.js";

console.log("Customer Routes Loaded");
// Create Customer
export const createCustomer = async (
  req,
  res
) => {
  try {
    const customer =
      await Customer.create(req.body);

    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get Customers
export const getCustomers = async (
  req,
  res
) => {
  try {
    const customers =
      await Customer.find();

    res.json(customers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Customer Claim History
export const getCustomerClaims =
  async (req, res) => {
    try {
      const claims = await Claim.find({
        customer: req.params.customerId,
      }).populate("customer");

      res.json(claims);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };