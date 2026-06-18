import mongoose from "mongoose";

const logSchema = new mongoose.Schema(
  {
    action: {
      type: String,
      required: true,
    },

    claimId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Claim",
    },

    details: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Log",
  logSchema
);