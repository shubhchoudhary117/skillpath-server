import { DataSource } from "typeorm";
import { UserTestSeries } from "../entities/user-test-series.entity";
import { BaseRepository } from "@src/shared/repositories/base.repository";

export class UserTestSeriesRepository extends BaseRepository<UserTestSeries> {
    constructor(dataSource: DataSource) {
        super(UserTestSeries, dataSource);
    }
}