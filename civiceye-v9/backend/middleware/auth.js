const router  = require("express").Router();
const bcrypt  = require("bcryptjs");
const jwt     = require("jsonwebtoken");
const db      = require("../config/db");
const { sendOTP, verifyOTP } = require("../services/otpService");

// POST /api/auth/send-otp
router.post("/send-otp", async (req, res) => {
  const { mobile } = req.body;
  if (!mobile || !/^\d{10}$/.test(mobile))
    return res.status(400).json({ error: "Invalid mobile number" });

  const otp = await sendOTP(mobile);        // sends via MSG91/Twilio
  res.json({ message: "OTP sent", expiresIn: 300 });
});

// POST /api/auth/verify-otp
router.post("/verify-otp", async (req, res) => {
  const { mobile, otp } = req.body;
  const valid = await verifyOTP(mobile, otp);
  if (!valid) return res.status(400).json({ error: "Invalid or expired OTP" });

  // Fetch or create user
  let result = await db.query("SELECT * FROM users WHERE mobile = $1", [mobile]);
  if (!result.rows.length) {
    result = await db.query(
      "INSERT INTO users (mobile, role) VALUES ($1, 'citizen') RETURNING *", [mobile]
    );
  }
  const user  = result.rows[0];
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, user });
});

// POST /api/auth/login  (password-based for demo accounts)
router.post("/login", async (req, res) => {
  const { mobile, password } = req.body;
  const result = await db.query("SELECT * FROM users WHERE mobile = $1", [mobile]);
  if (!result.rows.length) return res.status(404).json({ error: "User not found" });

  const user  = result.rows[0];
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return res.status(401).json({ error: "Incorrect password" });

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, user: { id: user.id, name: user.name, role: user.role, mobile: user.mobile } });
});

module.exports = router;