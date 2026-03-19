// src/events/sockets/socket.ts
import { Server, Socket } from "socket.io";
import http from "http";
import { createAdapter } from "@socket.io/redis-adapter";
import redis from "@src/common/redis/redis.client";
import { registerExamSocket } from "@src/modules/exam-node/socket/exam.socket";
import { namespaces } from "./socket.namespaces";
import { createNamespace } from "./create.namespaces";

let io: Server | null = null;

/**
 * Initialize global Socket.IO instance
 * @param server Node.js http.Server
 */
export const initSocket = (server: http.Server): Server => {
    if (io) return io;

    const corsOrigins = "*";

    io = new Server(server, {
        cors: {
            origin: corsOrigins,
            methods: ["GET", "POST"],
            credentials: true,
        },
        pingInterval: 25000,
        pingTimeout: 60000,
        maxHttpBufferSize: 1e6,
    });

    // Redis adapter for multi-server scaling with fallback
    const pubClient = redis;
    const subClient = pubClient.duplicate();

    Promise.all([pubClient.connect(), subClient.connect()])
        .then(() => {
            io!.adapter(createAdapter(pubClient, subClient));
            console.info("[Socket.IO] Redis adapter initialized");
        })
        .catch((err) => {
            console.warn("[Socket.IO] Redis adapter failed, using in-memory adapter", err);
        });

    //  Define namespaces for modularity
    namespaces.forEach(({ name, handler }) => {
        createNamespace(io!, name, handler);
    });

    // Graceful shutdown
    const shutdown = async () => {
        console.info("[Socket.IO] Shutting down gracefully...");
        try {
            await pubClient.disconnect();
            await subClient.disconnect();
            io?.close();
            console.info("[Socket.IO] Shutdown complete");
            process.exit(0);
        } catch (err) {
            console.error("[Socket.IO] Shutdown error:", err);
            process.exit(1);
        }
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);

    return io;
};

/* Get initialized Socket.IO instance anywhere in the app */
export const getIO = (): Server => {
    if (!io) throw new Error("Socket.IO not initialized");
    return io;
};
