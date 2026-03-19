import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "axios";
import { Response } from "express";
import { subjectService } from "../services/subject.service";
import { Subject } from "typeorm/persistence/Subject";

class SubjectController {

    public async CreateSubject(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const subject = await subjectService.createSubject(req.body);
            return res.status(HttpStatusCode.Created)
                .json({
                    success: true,
                    msg: "Subject Created",
                    data: subject
                })

        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message || "Internal server error" })
        }
    }

    public async getAllSubjects(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const subjects=await subjectService.getAllSubjects();
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    data: subjects
                })

        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message || "Internal server error" })
        }
    }

    public async getSubjectsForSelect(req:AuthRequest,res:Response):Promise<Response>{
       try {
            const subjects=await subjectService.getSubjectsForSelect();
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    data: subjects
                })

        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ message: error.message || "Internal server error" })
        }
    }
}

export const subjectController = new SubjectController();