const KEYWORD_MAP = {
  Electricity: ["light","power","electricity","wire","voltage","pole","transformer","outage"],
  Water:       ["water","pipe","leak","supply","drain","sewage","borewell","tap"],
  Gas:         ["gas","lpg","cylinder","leak","smell","pipeline","regulator"],
  Sanitation:  ["garbage","waste","sanitation","clean","trash","dump","sweeper","drain"],
  Roads:       ["road","pothole","traffic","signal","bridge","footpath","divider"],
  Health:      ["hospital","clinic","health","doctor","medicine","ambulance"],
  Parks:       ["park","garden","tree","bench","playground","green"],
  Transport:   ["bus","auto","rickshaw","metro","transport","route"],
  Education:   ["school","college","teacher","education","anganwadi"],
};

export function classifyComplaint(text) {
  const lower = text.toLowerCase();
  let dept = "Municipal", maxScore = 0;

  for (const [d, words] of Object.entries(KEYWORD_MAP)) {
    const score = words.filter(w => lower.includes(w)).length;
    if (score > maxScore) { maxScore = score; dept = d; }
  }

  // Gibberish/spam detection
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount < 3) return { valid: false, reason: "Too short" };
  if (/^[^a-zA-Z0-9\u0900-\u097F]+$/.test(text)) return { valid: false, reason: "Gibberish detected" };

  const score    = Math.min(99, Math.floor(Math.random() * 40) + 55 + maxScore * 5);
  const priority = score > 80 ? "HIGH" : score > 60 ? "MEDIUM" : "LOW";

  return { valid: true, dept, score, priority };
}