import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "axios";
import { Response } from "express";
import courseService from "./course.service";


class CourseController {
    public async createCourse(req: AuthRequest, res: Response): Promise<Response> {

        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Thumbnail is required",
                });
            }
            const addedCourse = await courseService.createCourse({
                ...req.body,
                thumbnail: req.file?.filename,
            });
            return res.status(HttpStatusCode.Ok).json(
                {
                    success: true,
                    mssg: "Create Successfull",
                    data: addedCourse
                })

        } catch (error: any) {
            console.log(error)
            return res.status(HttpStatusCode.BadRequest).json({
                success: false,
                message: error.message || "Something went wrong"
            })
        }
    }

    public async getAllCourses(req: AuthRequest, res: Response): Promise<Response> {
        try {
            let allCourses = await courseService.getAllCourses();
            return res.status(HttpStatusCode.Ok).json({
                data: allCourses,
            })
        }
        catch (error) {
            return res.status(HttpStatusCode.BadRequest)
                .json({
                    msg: error.message || "something went wrong"
                })
        }
    }
}

export default new CourseController();