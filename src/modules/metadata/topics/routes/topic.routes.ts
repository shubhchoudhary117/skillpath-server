import { authMiddleware } from "@src/middlewares/auth.middleware";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { Router } from "express";
import { CreateTopicDto } from "../dtos/create-topic.dto";
import { topicController } from "../controllers/topic.controller";

const topicRouter = Router();

topicRouter.post("/create", authMiddleware, validateDTO(CreateTopicDto), topicController.CreateTopic)
topicRouter.get("/all", authMiddleware, topicController.getAllTopics);
topicRouter.get("/for-select", authMiddleware, topicController.getTopicsForSelect);
topicRouter.get("/topics-of-subject/:subjectId", authMiddleware, topicController.getTopicsOfSubject);



export default topicRouter;