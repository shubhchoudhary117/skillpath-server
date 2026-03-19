

import { BaseRepository } from "@src/shared/repositories/base.repository";
import { DataSource } from "typeorm";
import { AppDataSource } from "@src/configuration/database";
import { BatchPhasePoint } from "../entities/batch-phase-points.entity";


export class BatchPhasesPointRepository extends BaseRepository<BatchPhasePoint>{
    constructor(dataSource:DataSource){
        super(BatchPhasePoint,AppDataSource)
    }

    public async getPhasePointByData(payload:any):Promise<BatchPhasePoint|null>{
        return this.repo.findOne({
            where:{...payload}
        })
    }
}