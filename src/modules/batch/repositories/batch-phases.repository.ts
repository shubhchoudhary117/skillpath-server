import { BaseRepository } from "@src/shared/repositories/base.repository";
import { DataSource } from "typeorm";
import { AppDataSource } from "@src/configuration/database";
import { BatchPhase } from "../entities/batch-phase.entity";


export class BatchPhasesRepository extends BaseRepository<BatchPhase> {
    constructor(dataSource: DataSource) {
        super(BatchPhase, AppDataSource)
    }

    public async findPhaseByData(payload: any): Promise<BatchPhase | null> {
        return this.repo.findOne({
            where: { ...payload }
        })
    }
}