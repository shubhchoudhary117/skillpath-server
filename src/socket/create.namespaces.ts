// src/events/sockets/createNamespace.ts
import { Server, Socket, Namespace } from "socket.io";

type NamespaceHandler = (socket: Socket) => void;

export const createNamespace = (
    io: Server,
    name: string,
    handler: NamespaceHandler
): Namespace => {
    const namespace = io.of(name);

    namespace.on("connection", (socket: Socket) => {
        console.log(`[${name}] Client connected:`, socket.id);

        handler(socket);

        socket.on("disconnect", () => {
            console.log(`[${name}] Client disconnected:`, socket.id);
        });
    });

    return namespace;
};
