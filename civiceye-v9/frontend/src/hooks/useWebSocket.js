import { useEffect, useRef, useState } from "react";
import { connectWS, subscribeToEvents, disconnectWS } from "../services/websocket";

export function useWebSocket(token, eventHandlers = {}) {
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!token) return;
    const socket = connectWS(token);
    socketRef.current = socket;

    socket.on("connect",    () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    subscribeToEvents(eventHandlers);

    return () => disconnectWS();
  }, [token]);

  return { connected, socket: socketRef.current };
}