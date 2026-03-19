import { Socket } from "socket.io";

export const registerExamSocket = (socket: Socket) => {
    socket.on("exam:join", (data) => {
        console.log("Exam join", data);
    });

    socket.on("exam:leave", () => {
        console.log("Exam leave");
    });
};