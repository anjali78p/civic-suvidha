const router  = require("express").Router();
const db      = require("../config/db");
const auth    = require("../middleware/auth");
const rbac    = require("../middleware/rbac");
const { classifyComplaint }   = require("../services/aiClassifier");
const { checkDuplicate }      = require("../services/duplicateDetector");
const { logToBlockchain }     = require("../services/blockchainLogger");
const { getSocket }           = require("../websocket/wsServer");

// GET /api/complaints
router.get("/", auth, async (req, res) => {
  const { status, dept, ward, page = 1, limit = 20 } = req.query;
  let where = [], vals = [];
  if (req.user.role === "citizen") { where.push(`user_id = $${vals.length+1}`); vals.push(req.user.id); }
  if (status) { where.push(`status = $${vals.length+1}`); vals.push(status); }
  if (dept)   { where.push(`department = $${vals.length+1}`); vals.push(dept); }

  const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const result = await db.query(
    `SELECT * FROM complaints ${whereClause} ORDER BY created_at DESC LIMIT $${vals.length+1} OFFSET $${vals.length+2}`,
    [...vals, limit, (page - 1) * limit]
  );
  res.json(result.rows);
});

// POST /api/complaints
router.post("/", auth, async (req, res) => {
  const { title, description, location, lat, lng } = req.body;

  // AI Classification
  const classified = classifyComplaint(title + " " + description);
  if (!classified.valid) return res.status(400).json({ error: classified.reason });

  // Duplicate check
  const dup = await checkDuplicate({ title, lat, lng });
  if (dup) return res.status(409).json({ error: "Duplicate", existingId: dup.id, message: "Similar complaint exists within 200m" });

  // Insert
  const result = await db.query(
    `INSERT INTO complaints (user_id, title, description, department, priority, score, location, lat, lng, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'PENDING') RETURNING *`,
    [req.user.id, title, description, classified.dept, classified.priority, classified.score, location, lat, lng]
  );
  const complaint = result.rows[0];

  // Blockchain log
  await logToBlockchain({ action: "COMPLAINT_FILED", entityId: complaint.id, userId: req.user.id });

  // WebSocket broadcast
  getSocket()?.emit("complaint:filed", { complaint });

  res.status(201).json(complaint);
});

// PATCH /api/complaints/:id
router.patch("/:id", auth, rbac("officer", "admin"), async (req, res) => {
  const { status, note } = req.body;
  const result = await db.query(
    "UPDATE complaints SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *",
    [status, req.params.id]
  );
  await logToBlockchain({ action: "STATUS_UPDATED", entityId: req.params.id, userId: req.user.id, meta: { status, note } });
  getSocket()?.emit("complaint:updated", result.rows[0]);
  res.json(result.rows[0]);
});

// POST /api/complaints/:id/upvote
router.post("/:id/upvote", auth, async (req, res) => {
  await db.query("UPDATE complaints SET votes = votes + 1 WHERE id = $1", [req.params.id]);
  res.json({ success: true });
});

module.exports = router;