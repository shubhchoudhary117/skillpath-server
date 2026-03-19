
import { AppDataSource } from "@src/configuration/database";
import { CreateTestInstructionsDto } from "./dtos/create-test-instructions";
import { TestInstructionsRepository } from "./test-instructions.repository";
import { TestInstructions } from "./TestInstructions.entity";
import testSeriesService from "@src/modules/test-series/test-series.service";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import testService from "../services/test.service";


class TestInstructionsService {
    public readonly testInstructionsRepo: TestInstructionsRepository;
    constructor() {
        this.testInstructionsRepo = new TestInstructionsRepository(AppDataSource);
    }

    public async createTestInstructions(payload: CreateTestInstructionsDto): Promise<TestInstructions> {
        const test = await testService.getTestById(payload.testId);
        if (!test) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test  Not Found");
        }
        return await this.testInstructionsRepo.create({ test, ...payload })

    }

    public async getInstructionsByTest(testId: string): Promise<TestInstructions> {
        const instruction = await this.testInstructionsRepo.findOne({
            where: { test: { id: testId } }
        })
        if (!instruction) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test not found")
        }
        return instruction;
    }
}

export const testInstructionsService = new TestInstructionsService();