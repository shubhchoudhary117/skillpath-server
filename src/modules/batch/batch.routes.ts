
import { Router } from "express";
import batchController from "./batch.controller";
import { authMiddleware } from "@src/middlewares/auth.middleware";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { CreateBatchDto } from "./dtos/create-batch.dto";
import { CreateBatchIncludesDto } from "./dtos/create-batch-includes.dto";
import { CreateBatchPhaseDto } from "./dtos/create-batch-phase.dto";
import { CreateBatchPhasePointDto } from "./dtos/create-batch-phase-point.dto";
import { CreateBatchFAQsDto } from "./dtos/create-batch-faqs.dto";
import { CreateBatchDetailDto } from "./dtos/create-batch-detail.dto";
import { imageUpload } from "@src/multer/multer.factory";
import { AdminRole } from "../admin/admin.roles";
import { UpdateBatchDto } from "./dtos/update-batch.dto";
import { roleGuard } from "@src/middlewares/guards/roles.guard";
import { normalizeFormData } from "@src/common/normalizers/normalizeFormData";

const batchRouter = Router();


// =================== GET REQUESTS ================

batchRouter.get("/get-all",
    authMiddleware,
    batchController.getAllBatches);

batchRouter.get("/exam/get-all",
    authMiddleware,
    batchController.getBatchByExam);

batchRouter.get("/details/get-all/:batchId",
    authMiddleware,
    batchController.getBatchAllDetails);

// =================== POST REQUESTS ================

batchRouter.post("/create",
    authMiddleware,
    // roleGuard([AdminRole.SUPER_ADMIN]),
    imageUpload.single("thumbnail"),
    normalizeFormData,
    validateDTO(CreateBatchDto),
    batchController.createBatch);

batchRouter.patch("/batch/:batchId",
    authMiddleware,
    // roleGuard([AdminRole.SUPER_ADMIN]),
    imageUpload.single("thumbnail"),
    normalizeFormData,
    validateDTO(UpdateBatchDto),
    batchController.updateBatch);



batchRouter.post("/batch/:batchId/create-includes",
    authMiddleware,
    roleGuard([AdminRole.ADMIN]),
    validateDTO(CreateBatchIncludesDto),
    batchController.createBatchIncludes);


batchRouter.post("/batch/:batchId/create-faqs",
    authMiddleware,
    roleGuard([AdminRole.ADMIN]),
    validateDTO(CreateBatchFAQsDto),
    batchController.createBatchFAQs);

batchRouter.post("/batch/:batchId/create-phases",
    authMiddleware,
    roleGuard([AdminRole.ADMIN]),
    validateDTO(CreateBatchPhaseDto),
    batchController.createBatchPhases);

batchRouter.post("/batch/:batchPhaseId/create-phasePoint",
    authMiddleware,
    roleGuard([AdminRole.ADMIN]),
    validateDTO(CreateBatchPhasePointDto),
    batchController.createBatchPhasesPoints);

batchRouter.post("/batch/:batchId/create-batchDetails",
    authMiddleware,
    roleGuard([AdminRole.ADMIN]),
    validateDTO(CreateBatchDetailDto),
    batchController.createBatchDetails);

batchRouter.get("/batch/:batchId",authMiddleware,batchController.getBatch)
batchRouter.get("/getAll-batches", authMiddleware, batchController.getAllBatches)

export default batchRouter;