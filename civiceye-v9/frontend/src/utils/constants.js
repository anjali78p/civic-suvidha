export const DEPARTMENTS = [
  "Electricity","Water","Gas","Sanitation",
  "Roads","Parks","Health","Education","Transport","Municipal"
];

export const PRIORITY_LEVELS = {
  HIGH:   { label: "High",   color: "#ef4444", bg: "#450a0a", slaHours: 4  },
  MEDIUM: { label: "Medium", color: "#f59e0b", bg: "#451a03", slaHours: 12 },
  LOW:    { label: "Low",    color: "#22c55e", bg: "#052e16", slaHours: 24 },
};

export const STATUS_COLORS = {
  PENDING:     "#f59e0b",
  IN_PROGRESS: "#3b82f6",
  RESOLVED:    "#22c55e",
  ESCALATED:   "#ef4444",
  CLOSED:      "#6b7280",
};

export const DEMO_ACCOUNTS = {
  "7777777777": { password: "demo@123",    role: "citizen", name: "Rajesh Kumar"  },
  "9999999999": { password: "officer@123", role: "officer", name: "Supriya Patil" },
  "8888888888": { password: "admin@123",   role: "admin",   name: "Amit Sharma"   },
};

export const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";
export const WS_URL   = process.env.REACT_APP_WS_URL  || "ws://localhost:5000";