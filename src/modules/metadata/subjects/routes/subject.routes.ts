import { authMiddleware } from "@src/middlewares/auth.middleware";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { Router } from "express";
import { CreateSubjectDto } from "../dtos/create-subject.dto";
import { subjectController } from "../controllers/subject.controller";

const subjectRouter = Router();

subjectRouter.post("/create", authMiddleware, validateDTO(CreateSubjectDto), subjectController.CreateSubject)
subjectRouter.get("/all", authMiddleware, subjectController.getAllSubjects)
subjectRouter.get("/for-select", authMiddleware, subjectController.getSubjectsForSelect)


export default subjectRouter;