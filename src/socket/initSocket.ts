// src/events/sockets/index.ts
import http from "http";
import { initSocket } from "./socket";
import { Socket,Server } from "socket.io";


export const initializeSockets = (server: http.Server): Server => {
  console.log("Initializing Socket.IO...");
  console.log("Initializing Socket.IO...");
  const io = initSocket(server);

  //global socket connection handler
  io.on("connection", (socket: Socket) => {
    console.log(`[GLOBAL] Client connected: ${socket.id} (transport=${socket.conn.transport.name})`);

    // Optional: connection check ping/pong
    socket.on("ping-check", (callback) => {
      callback({ status: "ok", timestamp: Date.now() });
    });

    // Disconnect handler
    socket.on("disconnect", (reason) => {
      console.log(`[GLOBAL] Client disconnected: ${socket.id} → ${reason}`);
    });

    // Error handler
    socket.on("error", (err) => {
      console.error(`[GLOBAL] Socket error: ${socket.id}`, err);
    });
  });

  // Optional: catch unhandled namespace errors
  io.on("connect_error", (err) => {
    console.error("[GLOBAL] Connect error:", err.message);
  });

  return io;
};
