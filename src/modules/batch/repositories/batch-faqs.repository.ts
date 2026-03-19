import { DataSource } from "typeorm";
import { BatchFAQ } from "../entities/batch-faqs.entity";
import { BaseRepository } from "@src/shared/repositories/base.repository";



export class BatchFAQsRepository extends BaseRepository<BatchFAQ> {
    constructor(dataSource: DataSource) {
        super(BatchFAQ, dataSource)
    }
}