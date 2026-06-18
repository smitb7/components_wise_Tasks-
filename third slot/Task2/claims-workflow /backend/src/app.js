import express from "express";
import cors from "cors";



import claimRoutes from "./routes/claimRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import logRoutes from "./routes/logRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/claims", claimRoutes);

app.use("/api/customers", customerRoutes);

app.use("/api/logs", logRoutes);

export default app;

