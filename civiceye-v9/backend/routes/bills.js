const router = require("express").Router();
const db     = require("../config/db");
const auth   = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  const result = await db.query(
    "SELECT * FROM bills WHERE user_id = $1 ORDER BY due_date ASC", [req.user.id]
  );
  res.json(result.rows);
});

router.get("/:id/receipt", auth, async (req, res) => {
  const result = await db.query("SELECT * FROM bills WHERE id = $1 AND user_id = $2", [req.params.id, req.user.id]);
  if (!result.rows.length) return res.status(404).json({ error: "Bill not found" });
  res.json({ receipt: result.rows[0], downloadUrl: `/receipts/${req.params.id}.pdf` });
});

module.exports = router;