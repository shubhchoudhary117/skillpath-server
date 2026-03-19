import { BaseRepository } from "@src/shared/repositories/base.repository";
import { DataSource } from "typeorm";
import { Topic } from "../entities/topic.entity";



export class TopicsRepository extends BaseRepository<Topic> {
    constructor(dataSource: DataSource) {
        super(Topic, dataSource)
    }
}