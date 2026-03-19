
import authController from "@src/modules/auth/auth.controller";
import { Router } from "express";


const authRouter:Router= Router();


authRouter.post("/sendOtp",authController.sendOtp);
authRouter.post("/verifyOtp",authController.verifyOtp);





export default authRouter;