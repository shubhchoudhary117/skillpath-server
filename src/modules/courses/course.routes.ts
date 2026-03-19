

import { Router } from "express";
import coursController from "./cours.controller";
import { authMiddleware } from "@src/middlewares/auth.middleware";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { CreateCourseDto } from "./dtos/createCourse.dto";
import { imageUpload } from "@src/multer/multer.factory";

const courseRouter = Router();


courseRouter.post("/create-course",
    authMiddleware,
    imageUpload.single("thumbnail"),
    validateDTO(CreateCourseDto),
    coursController.createCourse)
courseRouter.get("/getAll-course", authMiddleware, coursController.getAllCourses)

export default courseRouter