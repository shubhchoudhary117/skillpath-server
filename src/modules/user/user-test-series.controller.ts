import { Request, Response } from "express";
import UserTestSeriesService from "./services/user-test-series.service";
import { HttpStatusCode } from "@src/utils/codes/httpStatusCode";
import userTestSeriesService from "./services/user-test-series.service";

export class UserTestSeriesController {
   
    async purchase(req: Request, res: Response) {
        try {
            const dto = req.body; // Validate using middleware (class-validator)
            const purchase = await userTestSeriesService.purchesTestSeries(dto);
            return res.status(HttpStatusCode.OK).json({
                success: true,
                msg: "Test Series Purchased Successfully",
                data: purchase,
            });
        } catch (error: any) {
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                success: false,
                msg: error.message || "Something went wrong",
            });
        }
    }
}

export default new UserTestSeriesController();