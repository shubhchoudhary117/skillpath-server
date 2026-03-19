import { BaseRepository } from "@src/shared/repositories/base.repository";
import { TestSeries } from "../entities/test-series.entity";
import { DataSource } from "typeorm";
import { TestSeriesIncludesRepository } from "./testseries-includes.repository";
import { AppDataSource } from "@src/configuration/database";


export class TestSeriesRepository extends BaseRepository<TestSeries> {
    private readonly includesRepo: TestSeriesIncludesRepository;
    constructor(dataSource: DataSource) {
        super(TestSeries, dataSource);
        this.includesRepo = new TestSeriesIncludesRepository(AppDataSource);
    }


    public async findByExamId(examId: string): Promise<TestSeries[]> {
        const seriesList = await this.repo.createQueryBuilder("series")
            .where("series.exam = :examId", { examId })
            .getMany();

        for (const series of seriesList) {
            series.includes = await this.includesRepo.createQueryBuilder("includes")
                .where("includes.testSeries = :seriesId", { seriesId: series.id })
                .limit(4)
                .getMany();
        }
        return seriesList;
    }

    public async findAllWithIncludes(): Promise<any> {
        return this.repo.createQueryBuilder("t")
            .leftJoinAndSelect("t.includes", "includes")
            .getMany()
    }

    public async findWithAllDetails(testSeriesId: string): Promise<TestSeries | null> {
        return this.repo.createQueryBuilder("t")
            .where("t.id=:testSeriesId", { testSeriesId })
            .leftJoinAndSelect("t.includes", "includes")
            .leftJoinAndSelect("t.faqs", "faqs")
            .leftJoinAndSelect("t.details", "details")
            .leftJoinAndSelect("t.exam", "exam")
            .getOne();
    }

    public async findWithDetails(testSeriesId: string): Promise<TestSeries | null> {
        return this.repo.createQueryBuilder("t")
            .where("t.id=:testSeriesId", { testSeriesId })
            .leftJoinAndSelect("t.includes", "includes")
            .leftJoinAndSelect("t.faqs", "faqs")
            .leftJoinAndSelect("t.details", "details")
            .getOne();
    }



}