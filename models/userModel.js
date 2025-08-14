import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String },
    email: { type: String, trim: true, lowercase: true, unique: true },
    role: { type: String, enum: ["guest", "owner"], default: "guest" },
    password: { type: String, required: true },
    status: { type: String, default: "valid" },
  },
  {
    timestamps: true,
  }
);

userSchema.index({ email: 1 }, { unique: true });

const userModel = model("user", userSchema);
export default userModel;
