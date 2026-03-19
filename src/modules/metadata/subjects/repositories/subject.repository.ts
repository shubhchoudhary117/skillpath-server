import { BaseRepository } from "@src/shared/repositories/base.repository";
import { DataSource } from "typeorm";
import { Subject } from "../entities/subject.entity";



export class SubjectRepository extends BaseRepository<Subject> {
    constructor(dataSource: DataSource) {
        super(Subject, dataSource)
    }
}