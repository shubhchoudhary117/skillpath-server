import testSeriesService from "@src/modules/test-series/test-series.service";
import { CreateUserTestSeriesDto } from "../dto/purchase-test-series.dto";
import { UserTestSeries } from "../entities/user-test-series.entity";
import userService from "./user.service";
import { AppDataSource } from "@src/configuration/database";
import User from "../entities/user.entity";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "@src/utils/codes/httpStatusCode";
import { TestSeries } from "@src/modules/test-series/entities/test-series.entity";
import { UserTestSeriesRepository } from "../repositories/user.test-series.repository";


class UserTestSeriesService {

    public userTestSeriesRepo: UserTestSeriesRepository;

    constructor() {
        this.userTestSeriesRepo = new UserTestSeriesRepository(AppDataSource);
    }

    public async purchesTestSeries(payload: CreateUserTestSeriesDto): Promise<UserTestSeries> {

        return AppDataSource.transaction(async (manager) => {

            const user = await manager.findOne(User, {
                where: { id: payload.userId }
            });
            if (!user) {
                throw new CustomError(HttpStatusCode.NOT_FOUND, "User Not Found");
            }

            const testSeries = await manager.findOne(TestSeries, {
                where: { id: payload.testSeriesId }
            })

            if (!testSeries) {
                throw new CustomError(HttpStatusCode.NOT_FOUND, "Test Series Not Found");
            }

            const exist = await manager.findOne(UserTestSeries, {
                where: { user: { id: payload.userId }, testSeries: { id: payload.testSeriesId }, isActive: true },
            });
            if (exist) throw new CustomError(HttpStatusCode.BAD_REQUEST, "Test Series already purchased");


            const now = new Date();
            const validTill = new Date(now);
            validTill.setDate(now.getDate() + testSeries.validityDays);

            const userTestSeries = manager.create(UserTestSeries, {
                user,
                testSeries: testSeries,
                purchasedAt: now,
                validTill,
                isActive: true,
            });

            return await manager.save(userTestSeries);


        })
    }

}

export default new UserTestSeriesService();