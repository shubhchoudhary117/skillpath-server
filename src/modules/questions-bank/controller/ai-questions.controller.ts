import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "axios";
import { Response } from "express";
import { json } from "node:stream/consumers";
import { aiQuestionsService } from "../services/ai-questions.service";


class AIQuestionsController {
    public async createQuestions(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const user = req.user;
            if (!user) {
                return res.status(HttpStatusCode.Unauthorized)
                    .json({
                        success: false,
                        message: "UnAuthorized Access"
                    })
            }
            const questinos = await aiQuestionsService.createQuestion(req.body,user.id);
            return res.status(HttpStatusCode.Created)
                .json({
                    success: true,
                    data: questinos
                })
        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.InternalServerError)
                .json({ success: false, message: "Internal server error" })
        }
    }
}

export const aiQuestionsController = new AIQuestionsController();