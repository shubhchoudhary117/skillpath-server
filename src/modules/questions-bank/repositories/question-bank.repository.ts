import { BaseRepository } from "@src/shared/repositories/base.repository";
import { Question } from "../entities/questions-bank.entity";
import { DataSource } from "typeorm";

export class QuestionBankRepository extends BaseRepository<Question>{
    constructor(dataSource:DataSource){
        super(Question,dataSource);
    }

}