import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    name: String,

    role: String,

    permissions: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Admin", adminSchema);