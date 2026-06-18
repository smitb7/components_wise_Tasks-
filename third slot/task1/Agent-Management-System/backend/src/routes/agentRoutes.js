import express from "express";

import {
  createAgent,
  getAgents,
  updateAgentStatus,
  deleteAgent,
} from "../controllers/agentController.js";

const router = express.Router();

router.post("/", createAgent);

router.get("/", getAgents);

router.put("/status/:id", updateAgentStatus);

router.delete("/:id", deleteAgent);

export default router;