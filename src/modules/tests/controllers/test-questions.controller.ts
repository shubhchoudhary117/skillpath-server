import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "axios";
import { Response } from "express";
import { testQuestionsService } from "../services/test-questions.service";

class TestQuestionsController {
    public async addQuestions(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const testquestions = await testQuestionsService.addTestQuestions(req.body);
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                data: testquestions
            })
        } catch (error) {
            return res.status(error.statusCode || HttpStatusCode.InternalServerError).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }
    }

    public async getTestQuestionsAll(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testId } = req.params;
            const { pageNo, limit } = req.query;

            if (!testId) {
                return res.status(HttpStatusCode.BadRequest).json({
                    success: false,
                    msg: "Test ID is required"
                });
            }
            const page = Number(pageNo) || 1;
            const pageLimit = Number(limit) || 10;
            const questions = await testQuestionsService.getQuestionsByTestId(testId, page, pageLimit);
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                msg: "Questions fetched successfully",
                data: questions
            });
        } catch (error: any) {
            return res.status(error.statusCode || HttpStatusCode.BadRequest).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }
    }


    public async getTestQuestions(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testId } = req.params;

            if (!testId) {
                return res.status(HttpStatusCode.BadRequest).json({
                    success: false,
                    msg: "Test ID is required"
                });
            }

            const questions = await testQuestionsService.getQuestionsByTest(testId);
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                msg: "Questions fetched successfully",
                data: questions
            });
        } catch (error: any) {
            return res.status(error.statusCode || HttpStatusCode.BadRequest).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }
    }
}

export const testQuestionsController = new TestQuestionsController();