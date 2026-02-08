import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { sendOtpEmail } from "../config/mailer.js";

const router = express.Router();

/* ================= SEND OTP ================= */
router.post("/send-otp", async (req, res) => {
  try {
    const { emailOrPhone } = req.body;

    if (!emailOrPhone) {
      return res.status(400).json({ message: "Email is required" });
    }

    // 🔐 Generate OTP (string)
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min

    // ✅ FIND OR CREATE USER
    let user = await User.findOne({ emailOrPhone });

    if (!user) {
      user = new User({ emailOrPhone });
    }

    user.otp = otp;
    user.otpExpires = expiresAt;
    await user.save();

    // 📧 Send OTP
    await sendOtpEmail(emailOrPhone, otp);

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "OTP send failed" });
  }
});

/* ================= VERIFY OTP ================= */
router.post("/verify-otp", async (req, res) => {
  try {
    const { emailOrPhone, otp } = req.body;

    const user = await User.findOne({ emailOrPhone });

    if (!user) {
      return res.status(400).json({ message: "OTP not found" });
    }

    // ❗ Convert OTP to string before comparing
    if (user.otp !== otp.toString()) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpires < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // 🧹 Clear OTP
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    // 🔑 Generate JWT
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "OTP verification failed" });
  }
});

export default router; // ✅ MUST EXIST
