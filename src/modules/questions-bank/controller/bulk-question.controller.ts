import { HttpStatusCode } from "axios";
import { Response } from "express";
import { questionBankService } from "../services/question-bank.service";
import { AuthRequest } from "@src/middlewares/auth.middleware";
import { bulkQuestionsService } from "../services/bulk-question.service";

class BulkQuestionController {
    public async createQuestion(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(HttpStatusCode.Unauthorized)
                    .json({
                        message: "UnAuthorized Access",
                        success: false,
                    })
            }
            const file=req.file;
            if(!file){
                return res.status(HttpStatusCode.BadRequest)
                    .json({
                        message: "Questions File is Required",
                        success: false,
                    })
            }
            const question = await bulkQuestionsService.createQuestion(req.body, userId,file);
            return res.status(HttpStatusCode.Created)
                .json({
                    message: "Question Created Successfully",
                    success: true,
                    data: question
                })
        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.InternalServerError)
                .json({
                    message: error.message,
                    success: false
                })
        }
    }

    public async getAllQuestion(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const questions = await questionBankService.getAllQuestions();
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    data: questions
                })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({
                    message: error.message,
                    success: false
                })
        }
    }

    public async deleteQuestion(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { questionId } = req.params;
            if (!questionId) {
                return res.status(HttpStatusCode.BadRequest)
                    .json({
                        message: "Question Id Required",
                        success: false,
                    })
            }
            await questionBankService.deleteQuestion(questionId);
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    message: "Question Deleted",
                })

        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({
                    message: error.message,
                    success: false
                })
        }
    }
}

export const bulkQuestionController = new BulkQuestionController();