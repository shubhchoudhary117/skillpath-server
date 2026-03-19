
import { Socket } from "socket.io";


export const registerTestQuestionSocket=(socket:Socket)=>{
    socket.on("test-questions:join", (data) => {
        console.log("questions join", data);
    });

    socket.on("test-questions:leave", () => {
        console.log("question leave");
    });
}