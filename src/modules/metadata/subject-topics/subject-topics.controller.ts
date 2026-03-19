import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "axios";
import { Response } from "express";
import { subjectTopicService } from "./subject-topic.service";

class SubjectTopicController {
    public async createSubjectTopic(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const subjectTopic = await subjectTopicService.createSubjectTopic(req.body);
            return res.status(HttpStatusCode.Created)
                .json({
                    message: "Subject Topic Created Successfully",
                    success: true,
                    data: subjectTopic
                })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message })
        }
    }

    public async getAllSubjectTopoic(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const allSubjectTopics = await subjectTopicService.getAllSubjectTopics();
            return res.status(HttpStatusCode.Ok)
                .json({
                    message: "",
                    success: true,
                    data: allSubjectTopics
                })
        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message })
        }
    }

    public async getSubjectTopicBySubjectTopic(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { subjectId, topicId } = req.params;
            if (!subjectId && !topicId) {
                return res.status(HttpStatusCode.BadRequest)
                    .json({
                        message: "Subject Topic Id is required"
                    });
            }
            const result = await subjectTopicService.getSubjectTopicBySubjectTopic(subjectId, topicId);

            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    data: result
                })

        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message })
        }
    }
}

export const subjectTopicController = new SubjectTopicController();