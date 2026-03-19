import { Socket } from "socket.io";

export const registerTestSeriesSocket = (socket: Socket) => {
    socket.on("testseries:join", (data) => {
        console.log("test series join", data);
    });

    socket.on("testseries:leave", () => {
        console.log("Exam leave");
    });
};