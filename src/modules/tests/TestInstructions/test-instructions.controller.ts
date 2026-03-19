import { CustomError } from "@src/Errors/CustomError";
import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "axios";
import { Response } from "express";
import { testInstructionsService } from "./test-instructions.service";

class TestInstructionsController {

    public async createTestInstructions(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const instruction = await testInstructionsService.createTestInstructions(req.body);
            return res.status(HttpStatusCode.Created)
                .json({
                    data: instruction,
                    message: "Test Instruction Created",
                    success: true
                })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({
                    message: error.message,
                    success: false
                })
        }
    }

    public async getTestInstructionsByTest(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const { testId } = req.params;
            if (!testId) {
                throw new CustomError(HttpStatusCode.BadRequest, "Test Id is required")
            }
            const instruction = await testInstructionsService.getInstructionsByTest(testId);
            return res.status(HttpStatusCode.Created)
                .json({
                    data: instruction,
                    success: true
                })
        } catch (error) {
            return res.status(HttpStatusCode.InternalServerError)
                .json({
                    message: error.message,
                    success: false
                })
        }
    }
}

export const testInstructionsController = new TestInstructionsController()