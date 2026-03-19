



import { getIO } from "@src/socket/socket";


export const testSeriesEvents = {
    testSeriesCreated: (testSeries: any) => {
        const io = getIO();
        io.of("/testseries").emit("testseries-created", testSeries);
        console.log(`[EVENT] testseries-created emitted to institute`);
    },

    testSeriesUpdated: (testSeries: any) => {
        const io = getIO();
        io.of("/testseries").emit("testseries-updated", testSeries);
        console.log(`[EVENT] testseries-updated emitted to ALL clients`);
    },

    testSeriesDeleted:()=>{
        const io=getIO();
        io.of("/testseries").emit("testseries-deleted",{status:true,msg:"test series deleted"})
    }

};
