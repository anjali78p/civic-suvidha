export const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(amount);

export const formatDate = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  }).format(new Date(date));

export const formatDateTime = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  }).format(new Date(date));

export const maskMobile = (mobile) =>
  mobile.replace(/(\d{2})\d{6}(\d{2})/, "$1XXXXXX$2");

export const getSLAColor = (sla) => {
  if (!sla || sla === "OVERDUE") return "var(--red)";
  if (sla.includes("30m") || sla.includes("1h")) return "var(--gold)";
  return "var(--green)";
};