import { io } from "socket.io-client";
import { WS_URL } from "../utils/constants";

let socket = null;

export function connectWS(token) {
  socket = io(WS_URL, {
    auth: { token },
    transports: ["websocket"],
    reconnectionAttempts: 5,
  });

  socket.on("connect",    () => console.log("✅ WebSocket connected"));
  socket.on("disconnect", () => console.log("⚠️ WebSocket disconnected"));
  return socket;
}

export function getSocket() { return socket; }

export function subscribeToEvents(eventHandlers) {
  if (!socket) return;
  Object.entries(eventHandlers).forEach(([event, handler]) => {
    socket.on(event, handler);
  });
}

export function disconnectWS() {
  if (socket) { socket.disconnect(); socket = null; }
}

// Event names used across the app
export const WS_EVENTS = {
  COMPLAINT_FILED:   "complaint:filed",
  COMPLAINT_UPDATED: "complaint:updated",
  COMPLAINT_ESCALATED: "complaint:escalated",
  BILL_PAID:         "bill:paid",
  ADVISORY_PUBLISHED: "advisory:published",
  SLA_WARNING:       "sla:warning",
  SLA_BREACH:        "sla:breach",
};