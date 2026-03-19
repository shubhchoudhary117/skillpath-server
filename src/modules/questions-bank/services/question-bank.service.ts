import { AppDataSource } from "@src/configuration/database";
import { CreateQuestionDto } from "../dtos/create-question.dto";
import { Question, QuestionSource } from "../entities/questions-bank.entity";
import { Subject } from "@src/modules/metadata/subjects/entities/subject.entity";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import { Topic } from "@src/modules/metadata/topics/entities/topic.entity";
import { SubjectTopic } from "@src/modules/metadata/subject-topics/subject-topic.entity";
import { Option } from "../options/option.entity";
import { Admin } from "@src/modules/admin/entities/admin.entity";
import { QuestionBankRepository } from "../repositories/question-bank.repository";
import { QuestionsForSelectFilterDto } from "../dtos/questions-for-select.filter.dto";
import { AllQuestionsFilterDto } from "../dtos/all-questions-filter.dto";
import { Pagination } from "@src/shared/types/pagination.types";



class QuestionBankService {
    private readonly questionBankRepo: QuestionBankRepository;
    constructor() {
        this.questionBankRepo = new QuestionBankRepository(AppDataSource);
    }

    public async createQuestion(
        payload: CreateQuestionDto,
        userId: string
    ): Promise<Question> {

        const correctCount = payload.options.filter(o => o.isCorrect).length;
        if (correctCount === 0) {
            throw new CustomError(
                HttpStatusCode.BadRequest,
                "At least one correct option is required"
            );
        }

        return AppDataSource.transaction(async (manager) => {

            const user = await manager.findOne(Admin, { where: { id: userId } });
            if (!user) {
                throw new CustomError(HttpStatusCode.Unauthorized, "User Not Exist");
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

            // 1️⃣ Create Question
            const question = manager.create(Question, {
                questionText: payload.questionText,
                marks: payload.marks,
                negativeMarks: payload.negativeMarks,
                explanation: payload.explanation,
                type: payload.type,
                language: payload.language,
                difficulty: payload.difficulty,
                subjectId: subject.id,
                topicId: topic.id,
                subjectTopicId: subjectTopic.id,
                status: payload.status,
                source: QuestionSource.MANUAL,
                createdBy: user.id,
            });


            await manager.save(question);


            const options = payload.options.map(opt =>
                manager.create(Option, {
                    text: opt.text,
                    isCorrect: opt.isCorrect,
                    question,
                })
            );


            await manager.save(Option, options);
            question.options = options;

            return question;
        });
    }


    public async getAllQuestions(
        filters?: AllQuestionsFilterDto,
        pageNo?: number,
        limit?: number
    ): Promise<{
        items: Question[];
        pagination: Pagination
    }> {

        const page = Math.max(pageNo || 1, 1);
        const pageLimit = Math.min(limit || 10, 100);
        const skip = (page - 1) * pageLimit;

       
        const baseQb = this.questionBankRepo
            .createQueryBuilder("question");

        if (filters?.status?.length) {
            baseQb.andWhere("question.status IN (:...status)", {
                status: filters.status,
            });
        }

        if (filters?.type?.length) {
            baseQb.andWhere("question.type IN (:...type)", {
                type: filters.type,
            });
        }

        if (filters?.difficulty?.length) {
            baseQb.andWhere("question.difficulty IN (:...difficulty)", {
                difficulty: filters.difficulty,
            });
        }

        if (filters?.source?.length) {
            baseQb.andWhere("question.source IN (:...source)", {
                source: filters.source,
            });
        }

        if (filters?.language?.length) {
            baseQb.andWhere("question.language IN (:...language)", {
                language: filters.language,
            });
        }

        if (filters?.search) {
            baseQb.andWhere(
                `
            (
                question.questionText ILIKE :search
                OR question.status::text ILIKE :search
                OR question.type::text ILIKE :search
                OR question.difficulty::text ILIKE :search
                OR question.source::text ILIKE :search
                OR question.language::text ILIKE :search
            )
            `,
                { search: `%${filters.search}%` }
            );
        }

        
        const total = await baseQb.getCount();
        const totalPages = Math.ceil(total / pageLimit);

        const data = await baseQb
            .clone()
            .leftJoinAndSelect("question.options", "options")
            .skip(skip)
            .take(pageLimit)
            .getMany();

        return {
            items: data,
            pagination: {
                totalItems: total,
                totalPages,
                currentPage: page,
                limit: pageLimit,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
            },
        };
    }

    public async deleteQuestion(questionId: string): Promise<void> {
        await this.questionBankRepo.delete(questionId)
    }

    public async getQuestionsByFilter(payload: QuestionsForSelectFilterDto): Promise<Question[]> {
        const qb = this.questionBankRepo.createQueryBuilder("q");

        qb.where("q.subjectId = :subjectId", { subjectId: payload.subjectId })
            .andWhere("q.topicId = :topicId", { topicId: payload.topicId })
            .andWhere("q.type = :type", { type: payload.type })
            .andWhere("q.difficulty = :difficulty", { difficulty: payload.difficulty })
            .andWhere("q.status = :status", { status: payload.status });

        if (payload.subjectTopicId) {
            qb.andWhere("q.subjectTopicId = :subjectTopicId", { subjectTopicId: payload.subjectTopicId });
        }

        if (payload.language) {
            qb.andWhere("q.language = :language", { language: payload.language });
        }

        qb.orderBy("q.createdAt", "DESC");

        return qb.getMany();
    }
}

export const questionBankService = new QuestionBankService()