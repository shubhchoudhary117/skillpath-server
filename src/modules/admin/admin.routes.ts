

import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { Router } from "express";
import { LoginMobileDto, VerifyOtpDto } from "./dtos/request/auth.login.dto";
import adminAuthController from "./controllers/admin.auth.controller";
import { authMiddleware } from "@src/middlewares/auth.middleware";
import adminController from "./controllers/admin.controller";

const adminRouter=Router();

adminRouter.post("/auth/login/sendOtp",validateDTO(LoginMobileDto),adminAuthController.sendOtp)
adminRouter.post("/auth/login/verifyOtp",validateDTO(VerifyOtpDto),adminAuthController.verifyOtp)
adminRouter.get("/getMe",authMiddleware,adminController.getMe)

export default adminRouter;