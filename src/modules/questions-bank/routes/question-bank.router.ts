import { authMiddleware } from "@src/middlewares/auth.middleware";
import { Router } from "express";
import { questionBankController } from "../controller/question-bank.controller";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { CreateQuestionDto } from "../dtos/create-question.dto";
import { bulkQuestionController } from "../controller/bulk-question.controller";
import { CreateBulkQuestionDto } from "../dtos/create-bulk-questions.dto";
import { bulkFileUpload } from "../middlewares/bulk-questions-uploader.middleware";
import { aiQuestionsController } from "../controller/ai-questions.controller";
import { AIGenerateQuestionDto } from "../dtos/ai-generate-questions.dto";
import { QuestionsForSelectFilterDto } from "../dtos/questions-for-select.filter.dto";

const questionBankRouter=Router();

questionBankRouter.post("/question/create",authMiddleware,validateDTO(CreateQuestionDto),questionBankController.createQuestion)
questionBankRouter.post("/question/create/bulk",authMiddleware,bulkFileUpload.single("file"),validateDTO(CreateBulkQuestionDto),bulkQuestionController.createQuestion)
questionBankRouter.post("/question/create/ai",authMiddleware,validateDTO(AIGenerateQuestionDto),aiQuestionsController.createQuestions)
questionBankRouter.post("/questions/all",authMiddleware,questionBankController.getAllQuestion)
questionBankRouter.delete("/questions/:questionId",authMiddleware,questionBankController.deleteQuestion)
questionBankRouter.post("/filter-questions",validateDTO(QuestionsForSelectFilterDto),authMiddleware,questionBankController.getQuestionsByFilter)

export default questionBankRouter;