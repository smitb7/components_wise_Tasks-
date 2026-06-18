import express from "express";

import {
  createClaim,
  getClaims,
  reviewClaim,
  approveClaim,
  rejectClaim,
  getClaimMetrics,
} from "../controllers/claimController.js";

const router = express.Router();

router.post("/", createClaim);

router.get("/", getClaims);

router.get("/metrics", getClaimMetrics);

router.put("/review/:id", reviewClaim);

router.put("/approve/:id", approveClaim);

router.put("/reject/:id", rejectClaim);

export default router;



