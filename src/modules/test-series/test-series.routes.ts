import { authMiddleware } from "@src/middlewares/auth.middleware";
import { Router } from "express";
import testSeriesController from "./test-series.controller";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { imageUpload } from "@src/multer/multer.factory";
import { CreateTestSeriesFullDto } from "./dtos/create-test-series.dto";
import { text } from "node:stream/consumers";
import { UpdateTestSeriesDto } from "./dtos/update-test-series.dto";
import { normalizeFormData } from "@src/common/normalizers/normalizeFormData";

const testSeriesRouter = Router();

testSeriesRouter.post("/create-testSeries",
    authMiddleware,
    imageUpload.single("thumbnail"),
    normalizeFormData,
    validateDTO(CreateTestSeriesFullDto),
    testSeriesController.creatTestSeries)


testSeriesRouter.patch("/update-testSeries/:testSeriesId",
    authMiddleware,
    imageUpload.single("thumbnail"),
    normalizeFormData,
    validateDTO(UpdateTestSeriesDto),
    testSeriesController.updateTestSeries)

testSeriesRouter.get("/all",
    authMiddleware,
    testSeriesController.getAllTestSeries);

testSeriesRouter.get("/forSelect",
    authMiddleware,
    testSeriesController.getTestSeriesForSelect);

testSeriesRouter.get("/details/:testSeriesId",
    authMiddleware,
    testSeriesController.getTestSeriesDetails);


testSeriesRouter.get("/details-all/:testSeriesId",
    authMiddleware,
    testSeriesController.getTestSeriesAllDetails);


testSeriesRouter.get("/by-exam",
    authMiddleware,
    testSeriesController.getTestSeriesByExam);

testSeriesRouter.get("/testseries-select/:examId",authMiddleware,testSeriesController.getTestSeriesForSelectByExamId)

testSeriesRouter.delete("/remove/:testSeriesId", authMiddleware, testSeriesController.deleteTestSeries)

export default testSeriesRouter;