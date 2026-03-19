import { AppDataSource } from "@src/configuration/database";
import testSeriesService from "@src/modules/test-series/test-series.service";
import { TestRepository } from "../repositories/test.repository";
import { UserTestSeriesRepository } from "@src/modules/user/repositories/user.test-series.repository";
import { CreateTestDto } from "../dtos/create-test.dto";
import { HttpStatusCode } from "axios";
import { CustomError } from "@src/Errors/CustomError";
import { Test } from "../entities/test.entity";
import { TestsOfTestSeriesResponse } from "../Responses/testsOfTestSeries.response";
import { UpdatedTestDto } from "../dtos/update-test.dto";
import userService from "@src/modules/user/services/user.service";
import userTestSeriesService from "@src/modules/user/services/user-test-series.service";



class TestService {
    private testRepo: TestRepository;
    private readonly userTestSeriesRepo: UserTestSeriesRepository;
    constructor() {
        this.testRepo = new TestRepository(AppDataSource);
        this.userTestSeriesRepo = new UserTestSeriesRepository(AppDataSource);
    }

    // CREATE TEST ****************
    public async createTest(payload: CreateTestDto): Promise<Test | null> {
        let testSeries = await testSeriesService.findTestSeriesById(payload.testSeriesId);
        if (!testSeries) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test Series Not Found");
        }

        const testIsExist = await this.testRepo.findOne({ where: { id: testSeries.id } })

        if (testIsExist) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test Is already exist");
        }

        const newTest = new Test();
        newTest.title = payload.title;
        newTest.durationMinutes = payload.durationMinutes;
        newTest.totalMarks = payload.totalMarks;
        newTest.testSeries = testSeries;
        newTest.startTime = payload.startTime;
        newTest.endTime = payload.endTime;
        newTest.isLocked = payload.isLocked ?? true;
        newTest.maxAttempts = payload.maxAttempts ?? 1;
        newTest.totalQuestions = payload.totalQuestions ?? 0;


        return this.testRepo.create(newTest);
    }


    public async updateTest(payload: UpdatedTestDto, testId: string): Promise<Test> {

        return AppDataSource.transaction(async (manager) => {
            let test = await manager.findOne(Test, {
                where: { id: testId },
                relations: { testSeries: true }
            })
            if (!test) {
                throw new CustomError(HttpStatusCode.BadRequest, "Test Not Found")
            }

            if (payload.testSeriesId) {
                const testSeries = await testSeriesService.findTestSeriesById(payload.testSeriesId);

                if (!testSeries) {
                    throw new CustomError(HttpStatusCode.BadRequest, "Test Series Not Found");
                }
                test.testSeries = testSeries;
            }

            const scalerFields: (keyof Test)[] = [
                "title",
                "durationMinutes",
                "totalMarks",
                "startTime",
                "endTime",
                "isLocked",
                "maxAttempts",
                "totalQuestions"
            ]
            console.log(payload)

            scalerFields?.map((key) => {
                if (payload[key as keyof UpdatedTestDto] !== undefined) {
                    console.log(1)
                    test[key] = payload[key as keyof UpdatedTestDto] as never;
                }
            })

            return manager.save(test);
        })
    }

    // STAET TESTS BY SERIES ID ***************

    // public async startTest(userId: string, testId: string) {

    //     const test = await this.testRepo.findOne({
    //         where: { id: testId },
    //         relations: ["testSeries"]
    //     });
    //     if (!test) throw new NotFoundError("Test not found");

    //     // 1️⃣ purchase check
    //     const purchase = await this.userTestSeriesRepo.findOne({
    //         where: {
    //             user: { id: userId },
    //             testSeries: { id: test.testSeries.id },
    //             isActive: true
    //         }
    //     });
    //     if (!purchase) throw new ForbiddenError("Test series not purchased");

    //     // 2️⃣ expiry check
    //     const now = new Date();
    //     if (purchase.expiresAt < now) {
    //         throw new ForbiddenError("Test series expired");
    //     }

    //     // 3️⃣ test time check
    //     if (test.startTime && now < test.startTime) {
    //         throw new ForbiddenError("Test not started yet");
    //     }

    //     if (test.endTime && now > test.endTime) {
    //         throw new ForbiddenError("Test expired");
    //     }

    //     // 4️⃣ create attempt
    //     const attempt = this.attemptRepo.create({
    //         user: { id: userId },
    //         test,
    //         startedAt: now
    //     });

    //     await this.attemptRepo.save(attempt);

    //     return {
    //         attemptId: attempt.id,
    //         testId: test.id,
    //         startTime: attempt.startedAt
    //     };
    // }

    public async getTestSeriesTests(userId: string, testSeriesId: string): Promise<Test[] | null> {
        console.log("userId, testSeriesId", userId, testSeriesId);
        const purchases = await this.userTestSeriesRepo.findOne({
            where: {
                user: { id: userId },
                testSeries: { id: testSeriesId },
                isActive: true,
            }
        })
        console.log("purchases", purchases);
        return null
    }


    public async getTestsBySeriesByIdForDash(testSeriesId: string): Promise<TestsOfTestSeriesResponse> {

        const testSeries = await testSeriesService.findTestSeriesById(testSeriesId);

        if (!testSeries) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test Series not found");
        }

        const tests = await this.testRepo.find({
            where: {
                testSeries: { id: testSeries.id },
                isActive: true
            }
        })

        return { tests: tests, testSeries: { name: testSeries.title, id: testSeries.id }, count: 0 }
    }


    public async getTestsBySeriesById(testSeriesId: string, userId: string): Promise<TestsOfTestSeriesResponse> {

        const user = await userService.getUserById(userId);

        if (!user) {
            throw new CustomError(HttpStatusCode.Unauthorized, "User not found");
        }

        const testSeries = await testSeriesService.findTestSeriesById(testSeriesId);

        if (!testSeries) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test Series not found");
        }

        const purchase = await userTestSeriesService.userTestSeriesRepo.findOne({
            where: {
                user: { id: user.id },
                testSeries: { id: testSeries.id },
                isActive: true
            }
        })

        const tests = await this.testRepo.find({
            where: {
                testSeries: { id: testSeries.id },
                isActive: true
            }
        })

        const now = new Date();

        const validTests = tests.map((test) => {
            const isStarted = new Date(test.startTime) <= now;
            const isValidPurchase =
                purchase &&
                purchase.isActive &&
                new Date(purchase.validTill) >= now;

            return {
                ...test,
                isLocked: !(isValidPurchase && isStarted),
            };
        });
        return { tests: validTests, testSeries: { name: testSeries.title, id: testSeries.id }, count: 0 }
    }


    public async getTestById(id: string): Promise<Test | null> {
        return this.testRepo
            .createQueryBuilder("test")
            .leftJoin("test.testSeries", "testSeries")
            .addSelect([
                "testSeries.id",
                "testSeries.title",
            ])
            .where("test.id = :testId", { testId: id })
            .getOne();
    }

    public async getAllTests(): Promise<Test[]> {
        return this.testRepo.findAll();
    }

    public async getTestOfTestSeriesForSelect(testSeriesId: string): Promise<{ title: string, id: string }[]> {
        return this.testRepo.createQueryBuilder("test")
            .select(['test.id', 'test.title'])
            .where('test.testSeries=:testSeriesId', { testSeriesId })
            .getMany();
    }
}

export default new TestService();