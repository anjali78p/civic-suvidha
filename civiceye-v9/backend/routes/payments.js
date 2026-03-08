const router   = require("express").Router();
const db       = require("../config/db");
const auth     = require("../middleware/auth");
const Razorpay = require("razorpay");
const { logToBlockchain } = require("../services/blockchainLogger");
const { getSocket }       = require("../websocket/wsServer");

const razorpay = new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

// POST /api/payments/create-order
router.post("/create-order", auth, async (req, res) => {
  const { billId } = req.body;
  const bill = await db.query("SELECT * FROM bills WHERE id = $1 AND user_id = $2", [billId, req.user.id]);
  if (!bill.rows.length) return res.status(404).json({ error: "Bill not found" });

  const order = await razorpay.orders.create({
    amount:   bill.rows[0].amount * 100,  // paise
    currency: "INR",
    receipt:  `bill_${billId}`,
  });
  res.json({ orderId: order.id, amount: order.amount, currency: order.currency });
});

// POST /api/payments/verify
router.post("/verify", auth, async (req, res) => {
  const { orderId, paymentId, signature, billId } = req.body;
  const crypto = require("crypto");
  const expected = crypto.createHmac("sha256", process.env.RAZORPAY_SECRET)
    .update(`${orderId}|${paymentId}`).digest("hex");

  if (expected !== signature) return res.status(400).json({ error: "Invalid signature" });

  await db.query(
    "UPDATE bills SET status = 'PAID', paid_at = NOW(), payment_id = $1 WHERE id = $2",
    [paymentId, billId]
  );
  await logToBlockchain({ action: "BILL_PAID", entityId: billId, userId: req.user.id });
  getSocket()?.emit("bill:paid", { billId, paymentId });

  res.json({ success: true, receipt: `PMC${paymentId.slice(-8).toUpperCase()}` });
});

module.exports = router;