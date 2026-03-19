import { Router } from "express";
import UserTestSeriesService from "../services/user-test-series.service";
import userTestSeriesController, { UserTestSeriesController } from "../user-test-series.controller";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { CreateUserTestSeriesDto } from "../dto/purchase-test-series.dto";
import { authMiddleware } from "@src/middlewares/auth.middleware";

const userTestSerriesRouter = Router();

userTestSerriesRouter.post("/purchase",authMiddleware,validateDTO(CreateUserTestSeriesDto), userTestSeriesController.purchase);

export default userTestSerriesRouter;
