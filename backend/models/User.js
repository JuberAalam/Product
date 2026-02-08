import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  emailOrPhone: String,
  otp: String, // 👈 MUST be String
  expiresAt: Date,
});

export default mongoose.model("Otp", otpSchema);
