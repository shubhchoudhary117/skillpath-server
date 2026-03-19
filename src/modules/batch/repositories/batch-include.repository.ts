import { BaseRepository } from "@src/shared/repositories/base.repository";
import { BatchInclude } from "../entities/batch-includes.entity";
import { DataSource } from "typeorm";
import { AppDataSource } from "@src/configuration/database";


export class BatchIncludeRepository extends BaseRepository<BatchInclude>{
    constructor(dataSource:DataSource){
        super(BatchInclude,AppDataSource)
    }
}