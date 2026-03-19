import { AppDataSource } from "@src/configuration/database";
import { Question, QuestionSource } from "../entities/questions-bank.entity";
import { Admin } from "@src/modules/admin/entities/admin.entity";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import { AIGenerateQuestionDto } from "../dtos/ai-generate-questions.dto";
import { Subject } from "@src/modules/metadata/subjects/entities/subject.entity";
import { Topic } from "@src/modules/metadata/topics/entities/topic.entity";
import { generateQuestionsByAI } from "./AI/ai-questions.prompt.service";
import { SubjectTopic } from "@src/modules/metadata/subject-topics/subject-topic.entity";
import { Option } from "../options/option.entity";



class AIQuestionsService {
    public async createQuestion(payload: AIGenerateQuestionDto, userId: string): Promise<Question[]> {
        return AppDataSource.transaction(async (manager) => {
            const user = await manager.findOne(Admin, {
                where: { id: userId }
            })
            if (!user) {
                throw new CustomError(HttpStatusCode.Unauthorized, "User Not Exist")
            }
            const subject = await manager.findOne(Subject, {
                where: { id: payload.subjectId }
            })
            if (!subject) {
                throw new CustomError(HttpStatusCode.BadRequest, "Subject Not Exist")
            }
            const topic = await manager.findOne(Topic, {
                where: { id: payload.topicId }
            })
            if (!topic) {
                throw new CustomError(HttpStatusCode.BadRequest, "Topic Not Exist")
            }

            const subjectTopic = await manager.findOne(SubjectTopic, {
                where: { id: payload.subjectTopicId }
            })

            if (!subjectTopic) {
                throw new CustomError(HttpStatusCode.BadRequest, "Subject Topic Not Exist")
            }

          
            let questions = await generateQuestionsByAI({
                subject: subject.name,
                topic: topic.name,
                difficulty: payload.difficulty,
                totalQuestions: payload.numberOfQuestions,
                marks: payload.marks,
                negativeMarks: payload.negativeMarks ?? 0,
                language:payload.language,
                optionCount: 4,
            });


            const createdQuestions: Question[] = [];

            // Save Questions in question bank
            for (const que of questions) {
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

                const options = que.options.map((opt: Option) =>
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
        })

    }
}


export const aiQuestionsService = new AIQuestionsService();