import express from "express";
import cors from "cors";

import agentRoutes from "./routes/agentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import claimRoutes from "./routes/claimRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/agents", agentRoutes);
app.use("/api/admins", adminRoutes);
app.use("/api/claims", claimRoutes);

export default app;