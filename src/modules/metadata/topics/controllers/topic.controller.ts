import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "axios";
import { Response } from "express";
import { topicService } from "../services/topics.service";

class TopicController {

    public async CreateTopic(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const subject = await topicService.createTopic(req.body);
            return res.status(HttpStatusCode.Created)
                .json({
                    success: true,
                    msg: "Topic Created",
                    data: subject
                })

        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message || "Internal server error" })
        }
    }

    public async getAllTopics(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const subjects = await topicService.getAllTopics();
            return res.status(HttpStatusCode.Created)
                .json({
                    success: true,
                    data: subjects
                })

        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message || "Internal server error" })
        }
    }
    public async getTopicsForSelect(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const subjects = await topicService.getTopicsForSelect();
            return res.status(HttpStatusCode.Created)
                .json({
                    success: true,
                    data: subjects
                })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message || "Internal server error" })
        }

    }

    public async getTopicsOfSubject(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { subjectId } = req.params;
            if (!subjectId) {
                return res.status(HttpStatusCode.BadRequest)
                    .json({
                        success: false,
                        message: "Subject Id is required"
                    })
            }
            const topics = await topicService.getTopicsOfSubject(subjectId);
            return res.status(HttpStatusCode.Created)
                .json({
                    success: true,
                    data: topics
                })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message || "Internal server error" })
        }
    }
}

export const topicController = new TopicController();