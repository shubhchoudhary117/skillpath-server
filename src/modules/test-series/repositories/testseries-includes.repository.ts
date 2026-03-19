import { BaseRepository } from "@src/shared/repositories/base.repository";
import { TestSeriesInclude } from "../entities/test-series-includes.entity";
import { DataSource } from "typeorm";

export class TestSeriesIncludesRepository extends BaseRepository<TestSeriesInclude> {
    constructor(dataSource: DataSource) {
        super(TestSeriesInclude, dataSource)
    }
}