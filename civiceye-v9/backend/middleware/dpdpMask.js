// DPDP Act compliance — mask PII in responses
module.exports = (req, res, next) => {
  const originalJson = res.json.bind(res);
  res.json = (data) => {
    if (Array.isArray(data)) data = data.map(maskPII);
    else if (typeof data === "object") data = maskPII(data);
    return originalJson(data);
  };
  next();
};

function maskPII(obj) {
  if (!obj) return obj;
  const masked = { ...obj };
  if (masked.mobile) masked.mobile = masked.mobile.replace(/(\d{2})\d{6}(\d{2})/, "$1XXXXXX$2");
  if (masked.email)  masked.email  = masked.email.replace(/(.{2})(.*)(@.*)/, "$1***$3");
  if (masked.aadhaar) delete masked.aadhaar;
  return masked;
}