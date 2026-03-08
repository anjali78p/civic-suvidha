const db = require("../config/db");
const { logToBlockchain } = require("./blockchainLogger");
const { getSocket }       = require("../websocket/wsServer");

const SLA_HOURS = { HIGH: 4, MEDIUM: 12, LOW: 24 };

// Run every 15 minutes
exports.startWatchdog = () => {
  setInterval(checkSLABreaches, 15 * 60 * 1000);
  console.log("⏱ SLA Watchdog started");
};

async function checkSLABreaches() {
  const pending = await db.query(
    "SELECT * FROM complaints WHERE status IN ('PENDING','IN_PROGRESS')"
  );
  for (const c of pending.rows) {
    const slaHours   = SLA_HOURS[c.priority] || 24;
    const ageHours   = (Date.now() - new Date(c.created_at)) / 3600000;
    const breached   = ageHours >= slaHours;
    const forceEscalate = ageHours >= slaHours + 24;

    if (forceEscalate && c.status !== "ESCALATED") {
      await db.query("UPDATE complaints SET status = 'ESCALATED' WHERE id = $1", [c.id]);
      await logToBlockchain({ action: "FORCE_ESCALATED", entityId: c.id, userId: "system" });
      getSocket()?.emit("complaint:escalated", { id: c.id, reason: "T+24h force escalation" });
    } else if (breached && c.status === "PENDING") {
      await db.query("UPDATE complaints SET status = 'IN_PROGRESS' WHERE id = $1", [c.id]);
      getSocket()?.emit("sla:breach", { id: c.id, ageHours: Math.round(ageHours) });
    }
  }
}