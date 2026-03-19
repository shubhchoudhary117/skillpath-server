import { AppDataSource } from "@src/configuration/database";
import { QuestionBankRepository } from "../repositories/question-bank.repository";
import { CreateBulkQuestionDto } from "../dtos/create-bulk-questions.dto";
import { Question, QuestionSource } from "../entities/questions-bank.entity";
import User from "@src/modules/user/entities/user.entity";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import { Subject } from "@src/modules/metadata/subjects/entities/subject.entity";
import { Topic } from "@src/modules/metadata/topics/entities/topic.entity";
import { SubjectTopic } from "@src/modules/metadata/subject-topics/subject-topic.entity";
import { BulkQuestionParserService } from "./bulk-questions.parser.service";
import { Option } from "../options/option.entity";
import { Admin } from "@src/modules/admin/entities/admin.entity";


class BulkQuestionsService {
    private readonly questionsRepo: QuestionBankRepository;
    constructor() {
        this.questionsRepo = new QuestionBankRepository(AppDataSource);
    }

    public async createQuestion(
        payload: CreateBulkQuestionDto,
        userId: string,
        file: Express.Multer.File
    ): Promise<Question[]> {

        return AppDataSource.transaction(async (manager) => {

            const user = await manager.findOne(Admin, { where: { id: userId } });
            if (!user) {
                throw new CustomError(HttpStatusCode.Unauthorized, "User Not Found");
            }

            const subject = await manager.findOne(Subject, { where: { id: payload.subjectId } });
            if (!subject) {
                throw new CustomError(HttpStatusCode.BadRequest, "Subject Not Found");
            }

            const topic = await manager.findOne(Topic, { where: { id: payload.topicId } });
            if (!topic) {
                throw new CustomError(HttpStatusCode.BadRequest, "Topic Not Found");
            }

            const subjectTopic = await manager.findOne(SubjectTopic, {
                where: { id: payload.subjectTopicId }
            });
            if (!subjectTopic) {
                throw new CustomError(HttpStatusCode.BadRequest, "Subject Topic Not Found");
            }

            const parsedQuestions = await BulkQuestionParserService.parse(file);

            const createdQuestions: Question[] = [];

            for (const que of parsedQuestions) {
                const question = manager.create(Question, {
                    questionText: que.questionText,
                    explanation: que.explanation,
                    marks: que.marks,
                    negativeMarks: que.negativeMarks,
                    difficulty: payload.difficulty,
                    language: payload.language,
                    type: payload.type,
                    status: payload.status,
                    subjectId: subject.id,
                    topicId: topic.id,
                    subjectTopicId: subjectTopic.id,
                    source: QuestionSource.BULK,
                    createdBy: user.id
                });

                await manager.save(question);

                const options = que.options.map(opt =>
                    manager.create(Option, {
                        text: opt.text,
                        isCorrect: opt.isCorrect,
                        question
                    })
                );

                await manager.save(options);

                createdQuestions.push(question);
            }

            return createdQuestions;
        });
    }

}

export const bulkQuestionsService = new BulkQuestionsService();