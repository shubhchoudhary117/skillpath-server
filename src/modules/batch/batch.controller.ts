import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "@src/utils/codes/httpStatusCode";
import { Response } from "express";
import batchService from "./batch.service";
import { CustomError } from "@src/Errors/CustomError";
import { BatchInclude } from "./entities/batch-includes.entity";
import { Batch } from "typeorm";
import { BatchWithAllChilds } from "./types/batch.types";
import HTTP_STATUS_CODES from "@src/common/constants/HTTP_STATUS_CODES";
import { batchEvents } from "./socket/events/batch.events";

class BatchController {
    public async createBatch(req: AuthRequest, res: Response): Promise<Response> {
        try {

            if (!req.file) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    success: false,
                    msg: "Thumbnil is required"
                })
            }

            let batch = await batchService.createBatch(req.body, req.file)
            batchEvents.batchCreated(batch);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                data: batch,
                msg: "Batch Created Successfull"
            })
        } catch (error) {

            if (error.code === "23505") { // PostgreSQL unique violation
                throw new CustomError(HttpStatusCode.BAD_REQUEST, "Batch already exists");
            }
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ success: false, msg: error.message || "something went wrong" })
        }
    }

    public async updateBatch(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { batchId } = req.params;

            if (!batchId) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    success: false,
                    msg: "Batch Id Required"
                });
            }

            const batch = await batchService.updateBatch(
                batchId,
                req.body,
                req.file // optional
            );
            batchEvents.batchUpdated(batch);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                data: batch,
                msg: "Batch Updated Successfully"
            });

        } catch (error: any) {
            if (error.code === "23505") {
                throw new CustomError(HttpStatusCode.BAD_REQUEST, "Batch already exists");
            }

            return res.status(HttpStatusCode.BAD_REQUEST).json({
                success: false,
                msg: error.message || "Something went wrong"
            });
        }
    }


    public async createBatchIncludes(req: AuthRequest, res: Response): Promise<Response> {
        try {
            let { batchId } = req.params;

            if (!batchId) {
                return res.status(HttpStatusCode.BAD_REQUEST)
                    .json({
                        msg: "Batch  id not be empty",
                        success: false,
                    })
            }

            let batchIncludes = await batchService.createBatchIncludes(batchId, req.body);

            return res.status(HttpStatusCode.OK).json({
                success: true,
                msg: "Batch Includes Created Successfully",
                data: batchIncludes
            })
        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ msg: error.message || "Something went wrong" })
        }
    }


    public async createBatchFAQs(req: AuthRequest, res: Response): Promise<Response> {
        try {

            let { batchId } = req.params;

            if (!batchId) {
                return res.status(HttpStatusCode.BAD_REQUEST)
                    .json({
                        msg: "Batch id not be empty",
                        success: false,
                    })
            }

            const batchFaqs = await batchService.createBatchFAQs(batchId, req.body)

            return res.status(HttpStatusCode.OK).json({
                success: true,
                msg: "FAQs Created Successfully",
                data: batchFaqs
            })
        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ msg: error.message || "Something went wrong" })
        }
    }


    public async createBatchPhases(req: AuthRequest, res: Response): Promise<Response> {
        try {

            let { batchId } = req.params;

            if (!batchId) {
                return res.status(HttpStatusCode.BAD_REQUEST)
                    .json({
                        msg: "Batch id not be empty",
                        success: false,
                    })
            }

            const batchPhase = await batchService.createBatchPhase(batchId, req.body)

            return res.status(HttpStatusCode.OK).json({
                success: true,
                msg: "Batch Phase Created Successfully",
                data: batchPhase
            })
        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ msg: error.message || "Something went wrong" })
        }
    }


    public async createBatchPhasesPoints(req: AuthRequest, res: Response): Promise<Response> {
        try {

            let { batchPhaseId } = req.params;

            if (!batchPhaseId) {
                return res.status(HttpStatusCode.BAD_REQUEST)
                    .json({
                        msg: "Batch id not be empty",
                        success: false,
                    })
            }
            let batchPoint = await batchService.createBatchPhasePoint(batchPhaseId, req.body);

            return res.status(HttpStatusCode.OK).json({
                success: true,
                msg: "Batch Phase Point Created Successfully",
                data: batchPoint
            })
        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ msg: error.message || "Something went wrong" })
        }
    }


    public async createBatchDetails(req: AuthRequest, res: Response): Promise<Response> {

        let { batchId } = req.params;

        if (!batchId) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({
                    msg: "Batch id not be empty",
                    success: false,
                })
        }
        let batchDetail = await batchService.createBatchDetails(batchId, req.body);

        return res.status(HttpStatusCode.OK).json({
            success: true,
            msg: "Batch Detail  Created Successfully",
            data: batchDetail
        })
    }

    public async getAllBatches(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const includeInactive = req.query.includeInactive === 'true';
            let batches = await batchService.getAllBatches(includeInactive);
            return res.status(HttpStatusCode.OK)
                .json({
                    success: true,
                    data: batches,
                })
        } catch (error) {
            console.log(error)
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ msg: error.message || "Something went wrong" })
        }
    }

    public async getBatchByExam(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const userId = req.user?.id;

            if (!userId) {
                return res.status(HttpStatusCode.UNAUTHORIZED)
                    .json({
                        msg: "Invalid Token",
                        success: false,
                    })
            }

            let data = await batchService.getBatchesByUserExam(userId);
            return res.status(HttpStatusCode.OK)
                .json({
                    success: true,
                    data
                })
        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ msg: error.message || "Something went wrong" })
        }
    }


    public async getBatchAllDetails(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { batchId } = req.params;

            if (!batchId) {
                return res.status(HttpStatusCode.BAD_REQUEST)
                    .json({
                        status: false,
                        msg: "Batch Id is required"
                    })
            }
            const result = await batchService.getBatchWithAllChilds(batchId);
            return res.status(HttpStatusCode.OK)
                .json({
                    success: true,
                    data: result
                });

        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ msg: error.message || "Something went wrong" })
        }
    }


    public async getBatch(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { batchId } = req.params;
            if (!batchId) {
                return res.status(HTTP_STATUS_CODES.BadRequest).json({
                    msg: "Batch Id is required"
                })
            }
            const batch = await batchService.getBatchById(batchId);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                data: { batch }
            })

        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ msg: error.message || "Something went wrong" })
        }
    }
}

export default new BatchController();