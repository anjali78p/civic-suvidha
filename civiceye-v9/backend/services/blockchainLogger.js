const crypto = require("crypto");
const db     = require("../config/db");

let lastHash = "0".repeat(64);   // genesis block

exports.logToBlockchain = async ({ action, entityId, userId, meta = {} }) => {
  const payload = JSON.stringify({ action, entityId, userId, meta, prev: lastHash, ts: Date.now() });
  const hash    = crypto.createHash("sha256").update(payload).digest("hex");

  await db.query(
    "INSERT INTO blockchain_log (hash, prev_hash, action, entity_id, user_id, meta) VALUES ($1,$2,$3,$4,$5,$6)",
    [hash, lastHash, action, entityId, userId, JSON.stringify(meta)]
  );
  lastHash = hash;
  return hash;
};

exports.verifyChain = async () => {
  const rows = await db.query("SELECT * FROM blockchain_log ORDER BY created_at ASC");
  let prev   = "0".repeat(64);

  for (const row of rows.rows) {
    if (row.prev_hash !== prev) return { valid: false, brokenAt: row.id };
    prev = row.hash;
  }
  return { valid: true, blocks: rows.rows.length };
};