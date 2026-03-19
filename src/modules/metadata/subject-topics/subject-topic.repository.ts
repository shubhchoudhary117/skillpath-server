import { BaseRepository } from "@src/shared/repositories/base.repository";
import { SubjectTopic } from "./subject-topic.entity";
import { DataSource } from "typeorm";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";


export class SubjectTopicRepository extends BaseRepository<SubjectTopic> {
    constructor(dataSource: DataSource) {
        super(SubjectTopic, dataSource)
    }

    public async getSubjectTopicById(id: string): Promise<SubjectTopic> {
        const result= await this.repo.findOne({
            where: { id: id }
        })
        if(!result){
            throw new CustomError(HttpStatusCode.BadRequest,"Subject Topic Not found")
        }
        return result;
    }
}