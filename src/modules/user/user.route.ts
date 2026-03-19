
import { authMiddleware } from "@src/middlewares/auth.middleware";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import authController from "@src/modules/auth/auth.controller";
import userController from "@src/modules/user/user.controller";
import { Router } from "express";
import { UpdateUserBasicProfileDto } from "./dto/update-user-basic-profile.dto";

const userRouter: Router = Router();

userRouter.post("/update-profile", authMiddleware,validateDTO(UpdateUserBasicProfileDto), userController.updateUserBasicProfileInfo)
userRouter.get("/getMe", authMiddleware, userController.getUser)
userRouter.post("/complete-profile", authMiddleware, userController.updateUserName)
userRouter.post("/exam/update", authMiddleware, userController.updateUserExam)


export default userRouter;

