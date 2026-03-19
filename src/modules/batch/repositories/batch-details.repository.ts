import { BaseRepository } from "@src/shared/repositories/base.repository"
import { BatchDetail } from "../entities/batch-details.entity"
import { DataSource } from "typeorm"



export class BatchDetailsRepository extends BaseRepository<BatchDetail> {

    constructor(dataSource: DataSource) {
        super(BatchDetail, dataSource);
    }

    public async findDetailsByData(payload:any):Promise<BatchDetail | null>{
        return this.repo.findOne({
            where:{...payload}
        })
    }
}