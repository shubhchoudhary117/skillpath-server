
import { Socket } from "socket.io";


export const registerTestSocket=(socket:Socket)=>{
    socket.on("tests:join", (data) => {
        console.log("tests join", data);
    });

    socket.on("tests:leave", () => {
        console.log("tests leave");
    });
}