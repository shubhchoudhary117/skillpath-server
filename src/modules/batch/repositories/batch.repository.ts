import { BaseRepository } from "@src/shared/repositories/base.repository";
import { DataSource } from "typeorm";
import { Batch } from "../entities/batch.entity";
import { BatchWithAllChilds } from "../types/batch.types";



export class BatchRepository extends BaseRepository<Batch> {
    constructor(dataSource: DataSource) {
        super(Batch, dataSource);
    }

    public async findAllActive(): Promise<Batch[]> {
        return this.repo
            .createQueryBuilder("batch")
            .where("batch.status = :status", { status: true })
            .getMany();
    }

    public async findAllWithChilds(): Promise<Batch[]> {
        return this.repo
            .createQueryBuilder("batch")
            .leftJoinAndSelect("batch.course", "course")
            .leftJoinAndSelect("batch.includes", "includes")
            .leftJoinAndSelect("batch.phases", "phases")
            .leftJoinAndSelect("phases.points", "points")
            .leftJoinAndSelect("batch.faqs", "faqs")
            .leftJoinAndSelect("batch.details", "details")
            .where("batch.status = :status", { status: true })
            .getMany();
    }

    public async findBatchesByExamId(examId: string): Promise<Batch[]> {
        return this.repo.find({
            where: { exam: { id: examId },status:true },
        })
    }



    public async findBatchWithAllChilds(
        batchId: string
    ): Promise<Batch | null> {
        return this.repo.findOne({
            where: { id: batchId },
            relations: {
                includes: true,
                faqs: true,
                details: true,
                phases: true,
                features: true
            },
        });
    }




}