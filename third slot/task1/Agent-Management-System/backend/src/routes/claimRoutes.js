import express from "express";

import {
  calculateClaimPayout,
  getClaims,
} from "../controllers/claimController.js";

const router = express.Router();

router.post("/calculate", calculateClaimPayout);

router.get("/", getClaims);

export default router;