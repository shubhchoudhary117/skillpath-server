// src/events/sockets/namespace.registry.ts
import { registerBatchSocket } from "@src/modules/batch/socket/batch.socket";
import { registerExamSocket } from "@src/modules/exam-node/socket/exam.socket";
import { registerTestSeriesSocket } from "@src/modules/test-series/sockets/testseries.socket";
import { registerTestQuestionSocket } from "@src/modules/tests/Question/socket/registerTestQuestionSocket";
import { registerTestSocket } from "@src/modules/tests/sockets/registerTestSocket";

export const namespaces = [
  { name: "/exam", handler: registerExamSocket },
  { name: "/batch", handler: registerBatchSocket },
   { name: "/testseries", handler: registerTestSeriesSocket },
   { name: "/tests", handler: registerTestSocket },
   { name: "/test-questions", handler: registerTestQuestionSocket },
];