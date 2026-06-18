import mongoose from "mongoose";

const claimSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "submitted",
        "under_review",
        "approved",
        "rejected",
      ],
      default: "submitted",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Claim",
  claimSchema
);