require("dotenv").config();
const express   = require("express");
const http      = require("http");
const cors      = require("cors");
const helmet    = require("helmet");
const morgan    = require("morgan");
const { initWS } = require("./websocket/wsServer");

const app    = express();
const server = http.createServer(app);

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

// Routes
app.use("/api/auth",        require("./routes/auth"));
app.use("/api/complaints",  require("./routes/complaints"));
app.use("/api/bills",       require("./routes/bills"));
app.use("/api/payments",    require("./routes/payments"));
app.use("/api/advisories",  require("./routes/advisories"));
app.use("/api/documents",   require("./routes/documents"));
app.use("/api/meters",      require("./routes/meters"));
app.use("/api/connections",  require("./routes/connections"));
app.use("/api/users",       require("./routes/users"));
app.use("/api/kiosk",       require("./routes/kiosk"));

// Health check
app.get("/health", (_, res) => res.json({ status: "ok", ts: new Date() }));

// WebSocket
initWS(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 CivicEye backend running on port ${PORT}`));