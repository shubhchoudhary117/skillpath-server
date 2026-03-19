import { BaseRepository } from "@src/shared/repositories/base.repository";
import { TestInstructions } from "./TestInstructions.entity";
import { DataSource } from "typeorm";


export class TestInstructionsRepository extends BaseRepository<TestInstructions> {
    constructor(dataSource: DataSource) {
        super(TestInstructions, dataSource)
    }
}