import { AppDataSource } from "@src/configuration/database";
import { AddTestQuestionsDto } from "../dtos/add-test-questions.dto";
import { TestQuestion, TestQuestionSource } from "../entities/test-questions.entity";
import { Question } from "@src/modules/questions-bank/entities/questions-bank.entity";
import { In } from "typeorm";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import { Test } from "../entities/test.entity";
import { TestQuestionsRepository } from "../repositories/test-questions.repository";
import { Pagination } from "@src/shared/types/pagination.types";


class TestQuestionsService {
    private readonly testQuestionsRepo: TestQuestionsRepository;
    constructor() {
        this.testQuestionsRepo = new TestQuestionsRepository(AppDataSource);
    }

    public async addTestQuestions(
        payload: AddTestQuestionsDto
    ): Promise<TestQuestion[]> {


        return AppDataSource.transaction(async (manager) => {

            const test = await manager.findOne(Test, {
                where: { id: payload.testId }
            });

            if (!test) {
                throw new CustomError(HttpStatusCode.BadRequest, "Test not found");
            }

            if (test.totalQuestions < payload.questions.length) {
                throw new CustomError(HttpStatusCode.BadRequest, `You Can Add Only ${test.totalQuestions} Questions In This Test`)
            }

            const questions = await manager.find(Question, {
                where: { id: In(payload.questions) }
            });

            if (questions.length !== payload.questions.length) {
                throw new CustomError(HttpStatusCode.BadRequest, "Some questions not found");
            }


            const testQuestions = questions.map((question, index) => {
                return manager.create(TestQuestion, {
                    test,
                    question,
                    marks: payload.marks ?? question.marks,
                    negativeMarks: payload.negativeMarks ?? question.negativeMarks,
                    order: payload.order + index,
                    isActive: true
                });
            });


            return await manager.save(TestQuestion, testQuestions);
        });
    }

    public async getQuestionsByTestId(
        testId: string,
        pageNo: number,
        limit: number
    ): Promise<{
        items: Question[],
        pagination: Pagination
    }> {

        const skip = (pageNo - 1) * limit;

        const [testQuestions, total] = await this.testQuestionsRepo
            .createQueryBuilder("testq")
            .leftJoinAndSelect("testq.question", "question")
            .leftJoinAndSelect("question.options", "options")
            .where("testq.testId = :testId", { testId })
            .skip(skip)
            .take(limit)
            .getManyAndCount();

        const questions = testQuestions.map(tq => tq.question);

        const totalPages = Math.ceil(total / limit);

        return {
            items: questions,
            pagination: {
                totalItems: total,
                totalPages,
                currentPage: pageNo,
                limit,
                hasNextPage: pageNo < totalPages,
                hasPrevPage: pageNo > 1,
            }
        };
    }

    public async getQuestionsByTest(testId: string): Promise<Question[]> {
        const testQuestions = await this.testQuestionsRepo
            .createQueryBuilder("tq")
            .leftJoinAndSelect("tq.question", "q")
            .leftJoinAndSelect("q.options", "o")
            .where("tq.testId = :testId", { testId })
            .andWhere("tq.isActive = true")
            .orderBy("tq.order", "ASC")
            .getMany();

        // ✅ ONLY return questions (strip testQuestion layer)
        return testQuestions.map(tq => tq.question);
    }
}

export const testQuestionsService = new TestQuestionsService();