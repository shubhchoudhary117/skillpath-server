

import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "@src/utils/codes/httpStatusCode";
import { Response } from "express";
import questionService from "../Question/question.service";
import { testQuestionsEvents } from "../Question/socket/events/test-questions.events";


class QuestionController {


    public async getQuestionsByTestId(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testId } = req.params;
            if (!testId) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    success: false,
                    msg: "Test ID is required"
                });
            }
            const questions = await questionService.getQuestionsByTestId(testId);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                msg: "Questions fetched successfully",
                data: questions
            });
        } catch (error: any) {
            return res.status(error.statusCode || HttpStatusCode.BAD_REQUEST).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }
    }

    public async deleteQuestion(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { questionId } = req.params;
            if (!questionId) {
                res.status(HttpStatusCode.BAD_REQUEST).
                    json({
                        message: "Question id is required",
                        success: false,
                    })
            }
            await questionService.deleteQuestion(questionId);
            testQuestionsEvents.questionDeleted();
            return res.status(HttpStatusCode.OK)
                .json({
                    success: true,
                    message: "Question Is Deleted"
                })
        } catch (error) {
            return res.status(error.statusCode || HttpStatusCode.BAD_REQUEST).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }
    }


}

export default new QuestionController;