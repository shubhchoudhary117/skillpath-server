
import { payloadChecker } from "@src/utils/checkers/payloadChecker";
import { HttpStatusCode } from "axios"
import { Request, Response } from "express"
import examNodeService from "./exam-node.service";
import logger from "@src/utils/logs/logger";
import { AuthRequest } from "@src/middlewares/auth.middleware";
import HTTP_STATUS_CODES from "@src/common/constants/HTTP_STATUS_CODES";
import { GetExamTreeDto } from "./dto/get-exam-tree.dto";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { ExamTreeMode } from "./enum/exams-tree-query.enum";
import { examEvents } from "./socket/events/exam.events";
class ExamNodeController {

    public async createExamNode(req: Request, res: Response): Promise<Response> {
        try {
            if (!req.file) {
                return res.status(HttpStatusCode.BadRequest).json({
                    success: false,
                    msg: "Icon is required"
                })
            }
            const node = await examNodeService.createExamNode(req.body, req.file);
            examEvents.examCreated(node);
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                data: node,
            })
        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message })
        }

    }

    public async updateExam(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { id } = req.params;

            const node = await examNodeService.updateExam(
                id,
                req.body,
                req.file
            );
            examEvents.examUpdated(node);
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                data: node,
            });
        } catch (err: any) {
            console.log(err)
            return res.status(HttpStatusCode.BadRequest).json({
                success: false,
                msg: err.message,
            });
        }
    }


    async getTree(req: Request, res: Response) {
        try {
            console.log("Query Params:", req.params);
            const queryDto = plainToInstance(GetExamTreeDto, req.params);
            const errors = await validate(queryDto);
            if (errors.length > 0) {
                return res.status(400).json({
                    success: false,
                    errors: errors.map(err => Object.values(err.constraints ?? {})),
                });
            }

            const data = await examNodeService.getExamTree(
                queryDto.mode ?? ExamTreeMode.TREE
            );

            return res.status(200).json({
                success: true,
                data,
            });
        } catch (err: any) {
            return res.status(500).json({
                success: false,
                message: err.message,
            });
        }
    }





    async getExamTreeById(req: Request, res: Response) {
        try {
            let id = req.params.id;
            logger.info(id)
            if (!id) {
                return res.status(HTTP_STATUS_CODES.BadRequest).json({
                    success: false,
                    msg: "Id is not be empty",
                    data: []
                })
            }
            const exam = await examNodeService.getExamTreeById(id);
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                data: exam
            })
        } catch (err: any) {
            console.log(err)
            return res.status(500).json({ success: false, message: err.message });
        }
    }


    async getSubExamsOfExam(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const data = await examNodeService.getSubExamsOfExam(req.body);
            return res.status(HttpStatusCode.Ok).json({ data, success: true })
        } catch (error) {
            return res.json({ message: error.message || 'something wen wrong' });
        }
    }

    public async deleteExam(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { examId } = req.params;
            if (!examId) {
                return res.status(HTTP_STATUS_CODES.BadRequest).json({
                    success: false,
                    msg: "Exam Id is not be empty",
                })
            }
            await examNodeService.deleteExam(examId);
            return res.status(HttpStatusCode.Ok)
                .json({
                    message: "Exam Delete Successfully",
                    success: true
                })

        } catch (error) {
            return res.json({ message: error.message || 'something wen wrong' });
        }
    }

    public async getFinalLeafExamsForSelect(req: AuthRequest, res: Response): Promise<Response> {
        try {

            const exams = await examNodeService.getFinalLeafExamsForSelect();
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    data: exams
                })

        } catch (error) {
            return res.json({ message: error.message || 'something wen wrong' });
        }
    }

     public async getExamsForParentSelect(req: AuthRequest, res: Response): Promise<Response> {
        try {

            const exams = await examNodeService.getExamsForParentSelect();
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    data: exams
                })

        } catch (error) {
            return res.json({ message: error.message || 'something wen wrong' });
        }
    }

}

export default new ExamNodeController();