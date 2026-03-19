import morgan from 'morgan';
import path from 'path';
import helmet from 'helmet';
import express, { Request, Response, NextFunction } from 'express';
import Paths from '@src/common/constants/PATHS';
import ENV from './common/constants/ENV';
import HTTP_STATUS_CODES, { HttpStatusCodes, } from '@src/common/constants/HTTP_STATUS_CODES';
import { RouteError } from '@src/common/util/route-errors';
import { NODE_ENVS } from '@src/common/constants';
import cors from "cors"
import authRouter from './modules/auth/auth.route';
import logger from './utils/logs/logger';
import userRouter from './modules/user/user.route';
import { bootstrapDatabase } from './configuration/database';
import examNodeRouter from './modules/exam-node/examNodeRoutes';
import courseRouter from './modules/courses/course.routes';
import batchRouter from './modules/batch/batch.routes';
import testSeriesRouter from './modules/test-series/test-series.routes';
import testRouter from './modules/tests/test.routes';
import userTestSerriesRouter from './modules/user/routes/user-test-series.routes';
import redis from "./common/redis/redis.client";
import adminRouter from './modules/admin/admin.routes';
import http from "http";
import { initializeSockets } from './socket/initSocket';
import subjectRouter from './modules/metadata/subjects/routes/subject.routes';
import topicRouter from './modules/metadata/topics/routes/topic.routes';
import subjectTopicRouter from './modules/metadata/subject-topics/subject-topics.routers';
import questionBankRouter from './modules/questions-bank/routes/question-bank.router';


// create app
const app = express();
const server = http.createServer(app);
// connect to database
bootstrapDatabase();
initializeSockets(server);


/*****************************  Add Middilewares *********************************/
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Check enviorment and set middlewares
if (ENV.NodeEnv === NODE_ENVS.Dev) {
  app.use(morgan('dev'));
}

// Security
if (ENV.NodeEnv === NODE_ENVS.Production) {
  if (!process.env.DISABLE_HELMET) {
    app.use(helmet());
  }
}


/********************** Routes Logger *******************  */

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/user", userRouter);
app.use("/api/v1/exams", examNodeRouter);
app.use("/api/v1/course", courseRouter);
app.use("/api/v1/batches", batchRouter);
app.use("/api/v1/test-series", testSeriesRouter);
app.use("/api/v1/tests", testRouter);
app.use("/api/v1/user/test-series", userTestSerriesRouter);
app.use("/api/v1/metadata/subjects", subjectRouter)
app.use("/api/v1/metadata/subject-topic", subjectTopicRouter)
app.use("/api/v1/metadata/topics", topicRouter)
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/question-bank", questionBankRouter);
/********************** Add Logger *******************  */

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error("Request failed", {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });
  res.status(500).json({ status: "error", message: err.message });
});




/********************** Add Error *******************  */
app.use((err: Error, _: Request, res: Response, next: NextFunction) => {
  if (ENV.NodeEnv !== NODE_ENVS.Test.valueOf()) {
    logger.error("Node Env Missing", { message: err.message });
  }
  let status: HttpStatusCodes = HTTP_STATUS_CODES.BadRequest;
  if (err instanceof RouteError) {
    status = err.status;
    res.status(status).json({ error: err.message });
  }
  return next(err);
});




export default server;
