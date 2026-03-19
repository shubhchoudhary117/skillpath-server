import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "axios";
import { Response } from "express";
import testSeriesService from "./test-series.service";
import { testSeriesEvents } from "./sockets/events/testseries.events";

class TestSeriesController {
    public async creatTestSeries(req: AuthRequest, res: Response): Promise<Response> {
        try {

            if (!req.file) {
                return res.status(HttpStatusCode.BadRequest)
                    .json({
                        success: false,
                        msg: "File not be empty"
                    })
            }
            let testSeries = await testSeriesService.createTestSeries(req.body, req.file);
            testSeriesEvents.testSeriesCreated(testSeries);
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    msg: "Test Series Created Successfully",
                    data: testSeries
                })

        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.BadRequest)
                .json({
                    success: false,
                    msg: error.message || "something went wrong"
                })
        }
    }

    public async updateTestSeries(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testSeriesId } = req.params;

            if (!testSeriesId) {
                return res.status(HttpStatusCode.BadRequest)
                    .json({
                        success: false,
                        msg: "Test series id not be empty"
                    })
            }

            let testSeries = await testSeriesService.updateTestSeries(testSeriesId, req.body, req.file);
            testSeriesEvents.testSeriesUpdated(testSeries);
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    msg: "Test Series Updated Successfully",
                    data: testSeries
                })

        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.BadRequest)
                .json({
                    success: false,
                    msg: error.message || "something went wrong"
                })
        }
    }


    public async getAllTestSeries(req: AuthRequest, res: Response): Promise<Response> {
        try {
            let testSeries = await testSeriesService.getAllTestSeries();

            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    msg: "Test Series fetched successfully",
                    data: testSeries
                })

        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.BadRequest)
                .json({
                    success: false,
                    msg: error.message || "something went wrong"
                })
        }
    }

    public async getTestSeriesByExam(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const user = req.user;

            if (!user) {
                return res.status(HttpStatusCode.Unauthorized).json({
                    success: false,
                    msg: "Unauthorized Access"
                })
            }

            let testSeries = await testSeriesService.getTestSeriesByExamId(user.id);

            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    msg: "Test Series fetched successfully",
                    data: testSeries
                })

        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.BadRequest)
                .json({
                    success: false,
                    msg: error.message || "something went wrong"
                })
        }
    }

    public async getTestSeriesDetails(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testSeriesId } = req.params;
            if (!testSeriesId) {
                return res.status(HttpStatusCode.BadRequest).json({
                    msg: "Test Series Id is not be empty"
                })
            }
            const details = await testSeriesService.getTestSeriesDetails(testSeriesId);
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: HttpStatusCode.Ok,
                    msg: "Success",
                    data: details
                })

        } catch (error) {
            return res.status(HttpStatusCode.BadRequest)
                .json({
                    success: false,
                    msg: error.message || "something went wrong"
                })
        }
    }

    public async getTestSeriesAllDetails(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testSeriesId } = req.params;
            if (!testSeriesId) {
                return res.status(HttpStatusCode.BadRequest).json({
                    msg: "Test Series Id is not be empty"
                })
            }
            const details = await testSeriesService.getTestSeriesAllDetails(testSeriesId);
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    msg: "Success",
                    data: details
                })

        } catch (error) {
            return res.status(HttpStatusCode.BadRequest)
                .json({
                    success: false,
                    msg: error.message || "something went wrong"
                })
        }
    }

    public async deleteTestSeries(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testSeriesId } = req.params;
            if (!testSeriesId) {
                return res.status(HttpStatusCode.BadRequest)
                    .json({ msg: "Test Series id is required" })
            }
            const response = await testSeriesService.deleteTestSeries(testSeriesId);
            testSeriesEvents.testSeriesDeleted();
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                msg: "Test Series Deleted"
            })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError).json({ msg: error?.message || "Something went wrong" })
        }
    }

    public async getTestSeriesForSelect(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const testSeries = await testSeriesService.getTestSeriesForSelect();
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                data: testSeries
            })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ msg: error?.message || "Something went wrong" })
        }
    }

    public async getTestSeriesForSelectByExamId(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { examId } = req.params;
            if (!examId) {
                return res.status(HttpStatusCode.BadRequest)
                    .json({
                        message: "Exam id required",
                        success: false
                    })
            }
            const testSeries = await testSeriesService.getTestSeriesForSelectByExamId(examId);
            return res.status(HttpStatusCode.Ok).json({
                success: true,
                data: testSeries
            })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({ msg: error?.message || "Something went wrong" })
        }
    }
}

export default new TestSeriesController();