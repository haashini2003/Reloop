const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const User = require("./models/User");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ================= JWT SECRET =================

const JWT_SECRET = "reloop_secret_key_123";

// ================= OTP STORE =================

let otpStore = {};
// { email: { otp, expires } }

// ================= MAIL CONFIG =================

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ================= SEND OTP =================

app.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email required",
      });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP
    otpStore[email] = {
      otp,
      expires: Date.now() + 5 * 60 * 1000, // 5 mins
    };

    // Send mail
    await transporter.sendMail({
      from: `RELOOP 🔄 <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "RELOOP OTP Verification",
      text: `Your OTP is ${otp}. Valid for 5 minutes.`,
    });

    console.log("OTP SENT:", otp);

    res.json({
      success: true,
      message: "OTP sent successfully ✅",
    });
  } catch (err) {
    console.log("SEND OTP ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ================= VERIFY OTP =================

app.post("/verify-otp", (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = otpStore[email];

    if (!record) {
      return res.json({
        success: false,
        message: "OTP expired ❌",
      });
    }

    if (Date.now() > record.expires) {
      delete otpStore[email];

      return res.json({
        success: false,
        message: "OTP expired ❌",
      });
    }

    if (record.otp !== otp) {
      return res.json({
        success: false,
        message: "Invalid OTP ❌",
      });
    }

    delete otpStore[email];

    res.json({
      success: true,
      message: "OTP verified successfully ✅",
    });
  } catch (err) {
    console.log("VERIFY OTP ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ================= REGISTER =================

app.post("/register", async (req, res) => {
  try {
    const { password, ...rest } = req.body;

    // Check existing email
    const existingUser = await User.findOne({
      where: { email: rest.email },
    });

    if (existingUser) {
      return res.json({
        success: false,
        message: "Email already exists",
      });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      ...rest,
      password: hashed,
    });

    res.json({
      success: true,
      message: "Registered successfully ✅",
      user,
    });
  } catch (err) {
    console.log("REGISTER ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ================= LOGIN =================

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.json({
        success: false,
        message: "User not found ❌",
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.json({
        success: false,
        message: "Wrong password ❌",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      success: true,
      message: "Login successful ✅",
      token,
      user,
    });
  } catch (err) {
    console.log("LOGIN ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ================= PROTECTED PROFILE =================

const verifyToken = require("./middleware/auth");

app.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    console.log("PROFILE ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ================= START SERVER =================

sequelize
  .sync()
  .then(() => {
    app.listen(5000, () => {
      console.log("✅ Server running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.log("DATABASE ERROR:", err);
  });