import { BaseRepository } from "@src/shared/repositories/base.repository";
import { TestQuestion } from "../entities/test-questions.entity";
import { DataSource } from "typeorm";



export class TestQuestionsRepository extends BaseRepository<TestQuestion>{
    constructor(dataSource:DataSource){
        super(TestQuestion,dataSource)
    }
}