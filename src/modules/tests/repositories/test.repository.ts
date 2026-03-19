import { BaseRepository } from "@src/shared/repositories/base.repository";
import { Test } from "../entities/test.entity";
import { DataSource } from "typeorm";
import { AppDataSource } from "@src/configuration/database";


export class TestRepository extends BaseRepository<Test> {
    constructor(dataSource: DataSource) {
        super(Test, AppDataSource)
    }


    public async findTestsByTestSeriesId(seriesId: string): Promise<Test[]> {
        return await this.repo.find({
            where: {
                testSeries: { id: seriesId },
            },
        });
    }

    public async countByTestSeriesId(seriesId: string): Promise<number> {
        return this.repo.count({
            where: { testSeries: { id: seriesId } }
        });
    }

}