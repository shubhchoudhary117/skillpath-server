import { authMiddleware } from "@src/middlewares/auth.middleware";
import { Router } from "express";
import { subjectTopicController } from "./subject-topics.controller";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { CreateSubjectTopicDto } from "./dtos/create-subject-topic.dto";

const subjectTopicRouter=Router();


subjectTopicRouter.post("/create",authMiddleware,validateDTO(CreateSubjectTopicDto),subjectTopicController.createSubjectTopic);
subjectTopicRouter.get("/all",authMiddleware,subjectTopicController.getAllSubjectTopoic);
subjectTopicRouter.get("/by-subject-topic/:subjectId/:topicId",authMiddleware,subjectTopicController.getSubjectTopicBySubjectTopic);

export default subjectTopicRouter;