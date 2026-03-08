const db = require("../config/db");

// Jaccard similarity on word sets
function jaccardSimilarity(a, b) {
  const setA = new Set(a.toLowerCase().split(/\s+/));
  const setB = new Set(b.toLowerCase().split(/\s+/));
  const intersection = [...setA].filter(w => setB.has(w)).length;
  const union        = new Set([...setA, ...setB]).size;
  return union === 0 ? 0 : intersection / union;
}

// Haversine distance in meters
function haversineMeters(lat1, lng1, lat2, lng2) {
  const R  = 6371000;
  const φ1 = lat1 * Math.PI / 180, φ2 = lat2 * Math.PI / 180;
  const Δφ = (lat2 - lat1) * Math.PI / 180;
  const Δλ = (lng2 - lng1) * Math.PI / 180;
  const a  = Math.sin(Δφ/2)**2 + Math.cos(φ1)*Math.cos(φ2)*Math.sin(Δλ/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

exports.checkDuplicate = async ({ title, lat, lng }) => {
  const recent = await db.query(
    "SELECT * FROM complaints WHERE status != 'CLOSED' AND created_at > NOW() - INTERVAL '7 days'"
  );
  for (const c of recent.rows) {
    const textSimilar  = jaccardSimilarity(title, c.title) > 0.6;
    const withinRadius = lat && lng && c.lat && c.lng
      ? haversineMeters(lat, lng, c.lat, c.lng) < 200
      : false;
    if (textSimilar && withinRadius) return c;
  }
  return null;
};