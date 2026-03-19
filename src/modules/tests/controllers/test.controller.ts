import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "@src/utils/codes/httpStatusCode";
import { Response } from "express";
import { CustomError } from "@src/Errors/CustomError";
import testService from "../services/test.service";
import { Test } from "../entities/test.entity";

class TestController {

    public async createTest(req: AuthRequest, res: Response): Promise<Response> {
        try {
            let test = await testService.createTest(req.body);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                msg: "Test Created Successfully",
                data: test
            })
        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({
                    status: false,
                    msg: error.message || "Something wen wrong"
                })

        }
    }

    public async updateTest(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testId } = req.params;
            if (!testId) {
                return res.status(HttpStatusCode.BAD_REQUEST)
                    .json({
                        msg: "Test Id is Required"
                    })
            }
            let test = await testService.updateTest(req.body, testId);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                msg: "Test Updated Successfully",
                data: test
            })
        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({
                    status: false,
                    msg: error.message || "Something wen wrong"
                })

        }
    }

    public async getTestSeriesTests(req: AuthRequest, res: Response): Promise<Response> {
        try {
            let userId = req.user?.id;
            const { seriesId } = req.params;

            console.log("userId", userId);

            if (!seriesId) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    success: false,
                    msg: "Series ID is required"
                });
            }

            if (!userId) {
                return res.status(HttpStatusCode.UNAUTHORIZED).json({
                    success: false,
                    msg: "User not found"
                });
            }
            let tests = await testService.getTestSeriesTests(userId, seriesId);
            return res.status(HttpStatusCode.OK).json(
                {
                    msg: "",
                    success: true,
                    data: tests
                }
            )

        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({
                    status: false,
                    msg: error.message || "Something wen wrong"
                })
        }
    }

    public async getTestByTestSeries(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testSeriesId } = req.params;
            const userId = req.user?.id
            if (!userId) {
                return res.status(HttpStatusCode.UNAUTHORIZED)
                    .json({
                        message: "UnAuthorize Access",
                        success: false
                    })
            }
            if (!testSeriesId) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    success: false,
                    msg: "Series ID is required"
                });
            }
            const data = await testService.getTestsBySeriesById(testSeriesId, userId);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                data
            });
        } catch (error: any) {
            return res.status(error.statusCode || HttpStatusCode.BAD_REQUEST).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }
    }
    public async getTestByTestSeriesForDash(req: AuthRequest, res: Response): Promise<Response> {

        try {
            const { testSeriesId } = req.params;

            if (!testSeriesId) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    success: false,
                    msg: "Series ID is required"
                });
            }
            const data = await testService.getTestsBySeriesByIdForDash(testSeriesId);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                data
            });
        } catch (error: any) {
            return res.status(error.statusCode || HttpStatusCode.BAD_REQUEST).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }
    }

    public async getSingleTest(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testId } = req.params;
            if (!testId) {
                return res.status(HttpStatusCode.BAD_REQUEST)
                    .json({
                        msg: "Test Id Required",
                        success: false
                    })
            }
            const test = await testService.getTestById(testId);
            return res.status(HttpStatusCode.OK).
                json({
                    success: true,
                    data: test
                })
        } catch (error) {
            return res.status(error.statusCode || HttpStatusCode.BAD_REQUEST).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }

    }

    public async getAllTests(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const tests = await testService.getAllTests();
            return res.status(HttpStatusCode.OK).json({
                data: tests
            })
        } catch (error) {
            return res.status(error.statusCode || HttpStatusCode.BAD_REQUEST).json({
                success: false,
                msg: error.message || "Something went wrong",

            });
        }
    }

    public async getTestOfTestSeriesForSelect(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testSeriesId } = req.params;
            if (!testSeriesId) {
                return res.status(HttpStatusCode.BAD_REQUEST)
                    .json({
                        message: "Test Series id required",
                        success: false
                    })
            }
            const testSeries = await testService.getTestOfTestSeriesForSelect(testSeriesId);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                data: testSeries
            })
        } catch (error) {
            return res.status(HttpStatusCode.INTERNAL_SERVER)
                .json({ msg: error?.message || "Something went wrong" })
        }
    }







}

export default new TestController;