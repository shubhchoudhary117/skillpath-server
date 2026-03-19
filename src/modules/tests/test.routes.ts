import { authMiddleware } from "@src/middlewares/auth.middleware";
import { validateDTO } from "@src/middlewares/validations/validate-dto.middleware";
import { Router } from "express";
import { CreateTestDto } from "./dtos/create-test.dto";
import { CreateQuestionDto } from "./Question/dtos/create-question.dto";
import questionController from "./controllers/question.controller";
import testController from "./controllers/test.controller";
import { UpdatedTestDto } from "./dtos/update-test.dto";
import { AddTestQuestionsDto } from "./dtos/add-test-questions.dto";
import { testQuestionsController } from "./controllers/test-questions.controller";
import { CreateTestInstructionsDto } from "./TestInstructions/dtos/create-test-instructions";
import { testInstructionsController } from "./TestInstructions/test-instructions.controller";

const testRouter = Router();

testRouter.post("/create-test", authMiddleware,
    validateDTO(CreateTestDto),
    testController.createTest
)
testRouter.post("/update-test/:testId", authMiddleware,
    validateDTO(UpdatedTestDto),
    testController.updateTest
)


testRouter.post("/add-questions", authMiddleware,
    validateDTO(AddTestQuestionsDto),
    testQuestionsController.addQuestions
)

testRouter.post("/create-instructions", authMiddleware,
    validateDTO(CreateTestInstructionsDto),
    testInstructionsController.createTestInstructions
)


testRouter.delete("/questions/:questionId", authMiddleware, questionController.deleteQuestion)

testRouter.get("/all-tests", authMiddleware, testController.getAllTests)

testRouter.get("/single/:testId", authMiddleware,
    testController.getSingleTest
)

testRouter.get("/dash/by-testseries/:testSeriesId", authMiddleware,
    testController.getTestByTestSeriesForDash
)

testRouter.get("/by-testseries/:testSeriesId", authMiddleware,
    testController.getTestByTestSeries
)

testRouter.get("/test/questions-dash/:testId", authMiddleware,
    testQuestionsController.getTestQuestionsAll
)

testRouter.get("/test/questions/:testId", authMiddleware,
    testQuestionsController.getTestQuestions
)


testRouter.get("/instructions/:testId", authMiddleware, testInstructionsController.getTestInstructionsByTest)


testRouter.get("/for-select/:testSeriesId", authMiddleware,
    testController.getTestOfTestSeriesForSelect
)

export default testRouter;