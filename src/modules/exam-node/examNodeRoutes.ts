import { Router } from "express";
import examNodeController from "./exam-node.controller";
import { authMiddleware } from "@src/middlewares/auth.middleware";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { CreateExamNodeDto } from "./dto/CreateExamDto";
import { GetSubExamsDto } from "./dto/GetExamSubExams.dto";
import { imageUpload } from "@src/multer/multer.factory";
import { UpdateExamNodeDto } from "./dto/update-exam.dto";
import { normalizeFormData } from "@src/common/normalizers/normalizeFormData";

const examNodeRouter = Router();

examNodeRouter.post('/exam-node', authMiddleware, imageUpload.single("icon"), validateDTO(CreateExamNodeDto), examNodeController.createExamNode);
examNodeRouter.patch('/exam-node/:id', authMiddleware, imageUpload.single("icon"), normalizeFormData, validateDTO(UpdateExamNodeDto), examNodeController.updateExam);
examNodeRouter.get('/exam-tree/:mode', authMiddleware, examNodeController.getTree);
examNodeRouter.get("/single/:id", authMiddleware, examNodeController.getExamTreeById);
examNodeRouter.get("/leaf-exams/select", authMiddleware, examNodeController.getFinalLeafExamsForSelect);
examNodeRouter.get("/parent-exams/select", authMiddleware, examNodeController.getExamsForParentSelect);
examNodeRouter.get("/for-select/:id", authMiddleware, examNodeController.getExamTreeById);
examNodeRouter.delete("/single/:examId", authMiddleware, examNodeController.deleteExam);
examNodeRouter.post("/sub-exams", authMiddleware, validateDTO(GetSubExamsDto), examNodeController.getSubExamsOfExam);
export default examNodeRouter;