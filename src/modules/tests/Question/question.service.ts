import { AppDataSource } from "@src/configuration/database";
import { CreateQuestionDto } from "./dtos/create-question.dto";
import { QuestionRepository } from "./qauestion.repository";;
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import testService from "../services/test.service";
import { Question } from "@src/modules/questions-bank/entities/questions-bank.entity";


class QuestionsService {
    private readonly questionRepo: QuestionRepository;
    constructor() {
        this.questionRepo = new QuestionRepository(AppDataSource);
    }

    // public async createQuestion(payload: CreateQuestionDto): Promise<Question> {
    //     const test = await testService.findTestById(payload.testId);
    //     if (!test) {
    //         throw new CustomError(HttpStatusCode.BadRequest, "Test not found");
    //     }

    //     // const questionExists = await this.questionRepo.findOne({
    //     //     where: {
    //     //         questionText: payload.questionText,
    //     //         test: { id: payload.testId }
    //     //     }
    //     // });

    //     // if (questionExists) {
    //     //     throw new CustomError(HttpStatusCode.BadRequest, "Question already exists in this test");
    //     // }

    //     const correctCount = payload.options.filter(o => o.isCorrect).length;
    //     if (correctCount === 0) {
    //         throw new CustomError(
    //             HttpStatusCode.BadRequest,
    //             "At least one correct option is required"
    //         );
    //     }

    //     return await AppDataSource.transaction(async (manager) => {

    //         const question = manager.create(Question, {
    //             questionText: payload.questionText,
    //             marks: payload.marks,
    //             test
    //         });

    //         await manager.save(question);

    //         const options = payload.options.map(opt =>
    //             manager.create(Option, {
    //                 text: opt.text,
    //                 isCorrect: opt.isCorrect,
    //                 question
    //             })
    //         );

    //         await manager.save(options);

    //         return question;
    //     });
    // }

    public async getQuestionsByTestId(testId: string): Promise<Question[]> {
        const test = await testService.getTestById(testId);

        console.log("Tests:", test);

        if (!test) {
            throw new CustomError(HttpStatusCode.BadRequest, "Test not found");
        }

        const questions: Question[] | null = await this.questionRepo.findQuestionsByTestId(testId);
        return questions ?? [];
    }

    public async deleteQuestion(questionId: string): Promise<void> {
        await this.questionRepo.delete(questionId);
    }


}

export default new QuestionsService();