import { Question } from "@src/modules/questions-bank/entities/questions-bank.entity";
import { BaseRepository } from "@src/shared/repositories/base.repository";
import { DataSource } from "typeorm";


export class QuestionRepository extends BaseRepository<Question> {
    constructor(dataSource: DataSource) {
        super(Question, dataSource)
    }

   public async findQuestionsByTestId(id: string): Promise<Question[]> {
    return await this.repo.createQueryBuilder('question')
        .leftJoinAndSelect('question.options', 'option')
        .where('question.testId = :id', { id })
        .getMany();
}





}