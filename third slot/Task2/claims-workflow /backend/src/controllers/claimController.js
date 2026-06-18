import express from "express";
import redisClient from "../config/redis.js";
import Claim from "../models/Claim.js";
import Customer from "../models/Customer.js";
import Log from "../models/Log.js";


// Create Claim
export const createClaim = async (req, res) => {
  try {
    const {
      customer,
      title,
      description,
      amount,
    } = req.body;

    const claim = await Claim.create({
      customer,
      title,
      description,
      amount,
    });

    await Log.create({
      action: "CLAIM_SUBMITTED",
      claimId: claim._id,
      details: `Claim submitted for ₹${amount}`,
    });

    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get All Claims
export const getClaims = async (req, res) => {
  try {
    const claims = await Claim.find()
      .populate("customer");

    res.json(claims);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Move To Review
export const reviewClaim = async (req, res) => {
  try {
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      {
        status: "under_review",
      },
      {
        new: true,
      }
    );

    await Log.create({
      action: "CLAIM_REVIEWED",
      claimId: claim._id,
      details: "Claim moved to review",
    });

    res.json(claim);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Approve Claim
export const approveClaim = async (
  req,
  res
) => {
  try {
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      {
        status: "approved",
      },
      {
        new: true,
      }
    );

    await Log.create({
      action: "CLAIM_APPROVED",
      claimId: claim._id,
      details: "Claim approved",
    });

    res.json(claim);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Reject Claim
export const rejectClaim = async (
  req,
  res
) => {
  try {
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      {
        status: "rejected",
      },
      {
        new: true,
      }
    );

    await Log.create({
      action: "CLAIM_REJECTED",
      claimId: claim._id,
      details: "Claim rejected",
    });

    res.json(claim);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Aggregation Metrics
export const getClaimMetrics = async (
  req,
  res
) => {
  try {
    const cachedMetrics =
      await redisClient.get(
        "claim_metrics"
      );

    if (cachedMetrics) {
      console.log("CACHE HIT");

      return res.json(
        JSON.parse(cachedMetrics)
      );
    }

    console.log("CACHE MISS");

    const metrics = await Claim.aggregate([
      {
        $group: {
          _id: "$status",

          totalClaims: {
            $sum: 1,
          },

          totalAmount: {
            $sum: "$amount",
          },

          averageAmount: {
            $avg: "$amount",
          },
        },
      },
    ]);

    await redisClient.set(
      "claim_metrics",
      JSON.stringify(metrics),
      {
        EX: 60,
      }
    );

    res.json(metrics);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};