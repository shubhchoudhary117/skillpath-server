import { Socket } from "socket.io";

export const registerBatchSocket = (socket: Socket) => {
    socket.on("batch:join", (data) => {
        console.log("batch join", data);
    });

    socket.on("batch:leave", () => {
        console.log("batch leave");
    });
};