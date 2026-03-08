const { Server } = require("socket.io");
const jwt        = require("jsonwebtoken");

let io = null;

exports.initWS = (server) => {
  io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL, credentials: true }
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Unauthorized"));
    try {
      socket.user = jwt.verify(token, process.env.JWT_SECRET);
      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    console.log(`🔌 WS connected: ${socket.user?.id} (${socket.user?.role})`);
    socket.join(socket.user.role);      // join role room
    socket.on("disconnect", () => console.log(`❌ WS disconnected: ${socket.user?.id}`));
  });

  console.log("📡 WebSocket server initialized");
  return io;
};

exports.getSocket = () => io;