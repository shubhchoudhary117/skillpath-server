
import { getIO } from "@src/socket/socket";


export const testQuestionsEvents = {
    questionCreated: (data: any) => {
        const io = getIO();
        io.of("/test-question").emit("question-created", data);
    },

    questionUpdated: (data: any) => {
        const io = getIO();
        io.of("/test-questions").emit("question-updated", data);
    },

    questionDeleted: () => {
        const io = getIO();
        io.of("/test-questions").emit("question-deleted", { success: true })
    }

};
