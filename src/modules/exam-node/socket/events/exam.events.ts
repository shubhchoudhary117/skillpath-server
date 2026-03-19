
import { getIO } from "@src/socket/socket";


export const examEvents = {
    examCreated: (exam: any) => {
        const io = getIO();
        io.of("/exam").emit("exam-created", exam);
        console.log(`[EVENT] exam-created emitted to institute`);
    },

    examUpdated: (exam: any) => {
        const io = getIO();
        io.of("/exam").emit("exam-updated", exam);
        console.log(`[EVENT] exam-updated emitted to ALL clients`);
    },

};
