import mongoose from "mongoose";

const claimSchema = new mongoose.Schema(
  {
    claimAmount: Number,

    deductible: Number,

    payout: Number,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Claim", claimSchema);