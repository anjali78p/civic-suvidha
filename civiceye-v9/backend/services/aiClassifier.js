const KEYWORD_MAP = {
  Electricity: ["light","power","electricity","wire","voltage","pole","transformer","outage","current"],
  Water:       ["water","pipe","leak","supply","drain","sewage","borewell","contamination"],
  Gas:         ["gas","lpg","cylinder","leak","smell","pipeline"],
  Sanitation:  ["garbage","waste","sanitation","clean","trash","dump","sweeper","filth"],
  Roads:       ["road","pothole","traffic","signal","bridge","footpath"],
  Health:      ["hospital","clinic","ambulance","medicine","doctor"],
  Parks:       ["park","garden","tree","bench","playground"],
  Transport:   ["bus","route","metro","auto","schedule"],
  Education:   ["school","teacher","anganwadi","fees","scholarship"],
};

const GIBBERISH_PATTERN = /^[^a-zA-Z0-9\u0900-\u097F\u0C00-\u0C7F\u0B80-\u0BFF]{3,}$/;

exports.classifyComplaint = (text = "") => {
  if (!text || text.trim().length < 10)
    return { valid: false, reason: "Description too short (min 10 chars)" };

  if (GIBBERISH_PATTERN.test(text))
    return { valid: false, reason: "Gibberish or spam detected" };

  const lower  = text.toLowerCase();
  let dept = "Municipal", maxScore = 0;

  for (const [d, words] of Object.entries(KEYWORD_MAP)) {
    const score = words.filter(w => lower.includes(w)).length;
    if (score > maxScore) { maxScore = score; dept = d; }
  }

  const score    = Math.min(99, 55 + maxScore * 8 + (text.length > 100 ? 5 : 0));
  const priority = score >= 80 ? "HIGH" : score >= 60 ? "MEDIUM" : "LOW";
  const slaHours = priority === "HIGH" ? 4 : priority === "MEDIUM" ? 12 : 24;

  return { valid: true, dept, score, priority, slaHours };
};