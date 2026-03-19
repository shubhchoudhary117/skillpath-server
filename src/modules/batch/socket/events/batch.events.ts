
import { getIO } from "@src/socket/socket";


export const batchEvents = {
    batchCreated: (batch: any) => {
        const io = getIO();
        io.of("/batch").emit("batch-created", batch);
        console.log(`[EVENT] batch-created emitted to institute`);
    },

    batchUpdated: (batch: any) => {
        const io = getIO();
        io.of("/batch").emit("batch-updated", batch);
        console.log(`[EVENT] batch-updated emitted to ALL clients`);
    },

};
