const redis = require("../config/redis");

// Generate 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

exports.sendOTP = async (mobile) => {
  const otp = generateOTP();
  await redis.setEx(`otp:${mobile}`, 300, otp);   // 5 min TTL

  // --- Twilio integration ---
  // const client = require("twilio")(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
  // await client.messages.create({ to: `+91${mobile}`, from: process.env.TWILIO_PHONE, body: `Your CivicEye OTP: ${otp}` });

  // --- MSG91 integration ---
  // const msg91 = require("msg91")(process.env.MSG91_API_KEY, "CivicEye", "en");
  // await msg91.sendOTP(mobile, otp);

  console.log(`📱 OTP for ${mobile}: ${otp}`);   // dev fallback
  return otp;
};

exports.verifyOTP = async (mobile, inputOTP) => {
  const stored = await redis.get(`otp:${mobile}`);
  if (!stored || stored !== inputOTP) return false;
  await redis.del(`otp:${mobile}`);
  return true;
};