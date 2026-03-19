import { AppDataSource } from "@src/configuration/database";
import { TestSeries } from "./entities/test-series.entity";
import { TestSeriesRepository } from "./repositories/test-series.repository";
import courseService from "../courses/course.service";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";

import { DataSource } from "typeorm";
import { Course } from "../courses/entities/Course.entity";
import { TestSeriesInclude } from "./entities/test-series-includes.entity";
import { TestSeriesFAQs } from "./entities/test-series-faqs.entity";
import { CreateTestSeriesFullDto } from "./dtos/create-test-series.dto";
import { Batch } from "../batch/entities/batch.entity";
import { ExamNode } from "../exam-node/exam-node.entity";
import { uploadImageToCloudinary } from "@src/services/cloudServices/cloudnary.service";
import userService from "../user/services/user.service";
import { UpdateTestSeriesDto } from "./dtos/update-test-series.dto";
import examNodeService from "../exam-node/exam-node.service";
import { TestSeriesDetails } from "./entities/test-series-details.entity";

class TestSeriesService {
    private readonly testSeriesRepo: TestSeriesRepository;

    constructor() {
        this.testSeriesRepo = new TestSeriesRepository(AppDataSource);
    }



    public async createTestSeries(
        payload: CreateTestSeriesFullDto,
        file: Express.Multer.File
    ): Promise<TestSeries> {

        const banner = await uploadImageToCloudinary(file, {
            folder: "test-series/thumbnails",
        });

        return AppDataSource.transaction(async (manager) => {

            const exam = await manager.findOneBy(ExamNode, { id: payload.examId });
            if (!exam) {
                throw new CustomError(HttpStatusCode.BadRequest, "Exam not found");
            }

            const exists = await manager.exists(TestSeries, {
                where: { title: payload.title, exam: { id: payload.examId } },
            });

            if (exists) {
                throw new CustomError(
                    HttpStatusCode.BadRequest,
                    "Test series already exists for this exam"
                );
            }

            const testSeries = manager.create(TestSeries, {
                ...payload,
                thumbnail: banner.url,
                status: payload.status ?? false,
                exam,
                includes: payload.includes?.map(i =>
                    manager.create(TestSeriesInclude, i)
                ),
                faqs: payload.faqs?.map(f =>
                    manager.create(TestSeriesFAQs, f)
                ),
            });

            return manager.save(testSeries);
        });
    }

    public async updateTestSeries(
        testSeriesId: string,
        payload: UpdateTestSeriesDto,
        file?: Express.Multer.File
    ): Promise<TestSeries> {

        return AppDataSource.transaction(async (manager) => {

            const testSeries = await manager.findOne(TestSeries, {
                where: { id: testSeriesId },
                relations: ["includes", "details", "faqs", "exam"],
            });

            if (!testSeries) {
                throw new CustomError(HttpStatusCode.BadRequest, "Test Series Not Found");
            }

            /* ---------- Thumbnail ---------- */
            if (file) {
                const result = await uploadImageToCloudinary(file, {
                    folder: "test-series/thumbnails",
                });
                testSeries.thumbnail = result.url;
            }

            /* ---------- Exam ---------- */
            if (payload.examId) {
                const exam = await manager.findOne(ExamNode, {
                    where: { id: payload.examId },
                });

                if (!exam) {
                    throw new CustomError(HttpStatusCode.BadRequest, "Exam Not Found");
                }

                testSeries.exam = exam;
            }

            /* ---------- Scalar Fields (WHITELIST) ---------- */
            const SCALAR_FIELDS: (keyof TestSeries)[] = [
                "title",
                "originalPrice",
                "sellingPrice",
                "discountPercent",
                "validityDays",
                "status",
            ];

            SCALAR_FIELDS.forEach((key) => {
                if (payload[key as keyof UpdateTestSeriesDto] !== undefined) {
                    testSeries[key] = payload[key as keyof UpdateTestSeriesDto] as never;
                }
            });

            /* ---------- Includes ---------- */
            if (payload.includes !== undefined) {
                await manager.delete(TestSeriesInclude, {
                    testSeries: { id: testSeriesId },
                });

                testSeries.includes = payload.includes.map((inc) =>
                    manager.create(TestSeriesInclude, {
                        ...inc,
                        testSeries,
                    })
                );
            }

            /* ---------- Details ---------- */
            if (payload.details !== undefined) {
                await manager.delete(TestSeriesDetails, {
                    testSeries: { id: testSeriesId },
                });

                testSeries.details = payload.details.map((detail) =>
                    manager.create(TestSeriesDetails, {
                        ...detail,
                        testSeries,
                    })
                );
            }

            /* ---------- FAQs ---------- */
            if (payload.faqs !== undefined) {
                await manager.delete(TestSeriesFAQs, {
                    testSeries: { id: testSeriesId },
                });

                testSeries.faqs = payload.faqs.map((faq) =>
                    manager.create(TestSeriesFAQs, {
                        ...faq,
                        testSeries,
                    })
                );
            }

            return manager.save(testSeries);
        });
    }



    public async getAllTestSeries(): Promise<TestSeries[] | null> {
        return await this.testSeriesRepo.findAllWithIncludes();
    }


    public async findTestSeriesById(id: string): Promise<TestSeries | null> {
        return this.testSeriesRepo.findById(id);
    }

    public async getTestSeriesByExamId(userId: string): Promise<TestSeries[] | null> {
        const userExam = await userService.getUserSelectedExams(userId);
        if (!userExam || userExam.length === 0) {
            throw new CustomError(HttpStatusCode.BadRequest, "User has not selected any exam");
        }
        return this.testSeriesRepo.findByExamId(userExam[0].id);
    }

    public async getTestSeriesDetails(testseriesId: string): Promise<TestSeries> {
        const test = await this.testSeriesRepo.findWithDetails(testseriesId);
        if (!test) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test Series Not Found");
        }
        return test;
    }

    public async getTestSeriesAllDetails(testseriesId: string): Promise<TestSeries> {
        const test = await this.testSeriesRepo.findWithAllDetails(testseriesId);
        if (!test) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test Series Not Found");
        }
        return test;
    }

    public async deleteTestSeries(testSeriesId: string): Promise<void> {
        const series = await this.testSeriesRepo.findOne({
            where: { id: testSeriesId },
            relations: ['includes', 'details', 'faqs'],
        });

        if (!series) return;

        await this.testSeriesRepo.remove(series);
    }


    public async getTestSeriesForSelect() {
        return this.testSeriesRepo
            .createQueryBuilder('node')
            .select(['node.id', 'node.title'])
            .orderBy('node.title', 'ASC')
            .getMany();
    }

    public async getTestSeriesForSelectByExamId(examId:string):Promise<{title:string,id:string}[]>{
        return this.testSeriesRepo.createQueryBuilder("t")
        .select(['t.id','t.title'])
        .where('t.exam=:examId',{examId})
        .getMany();
    }
}

export default new TestSeriesService();
