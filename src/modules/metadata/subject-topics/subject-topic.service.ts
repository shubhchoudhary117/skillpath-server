import { print } from "ioredis";
import { CreateSubjectTopicDto } from "./dtos/create-subject-topic.dto";
import { SubjectTopic } from "./subject-topic.entity";
import { SubjectTopicRepository } from "./subject-topic.repository";
import { AppDataSource } from "@src/configuration/database";
import { subjectService } from "../subjects/services/subject.service";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import { topicService } from "../topics/services/topics.service";


class SubjectTopicService {
    private readonly subjectTopicRepo: SubjectTopicRepository;
    constructor() {
        this.subjectTopicRepo = new SubjectTopicRepository(AppDataSource);
    }
    public async createSubjectTopic(payload: CreateSubjectTopicDto): Promise<SubjectTopic> {
        const subject = await subjectService.getSubjectById(payload.subjectId);
        if (!subject) {
            throw new CustomError(HttpStatusCode.BadRequest, "Subject Not found");
        }
        const topic = await topicService.getTopicById(payload.topicId);
        if (!topic) {
            throw new CustomError(HttpStatusCode.BadRequest, "Topic Not found");
        }
        let object = {
            subject: subject,
            topic: topic
        }
        return await this.subjectTopicRepo.create(object);
    }

    public async getAllSubjectTopics(): Promise<SubjectTopic[]> {
        return await this.subjectTopicRepo.createQueryBuilder("st")
            .leftJoinAndSelect("st.subject", "subject")
            .leftJoinAndSelect("st.topic", "topic")
            .getMany();
    }

    public async getSubjectTopicBySubjectTopic(
        subjectId: string,
        topicId: string
    ): Promise<SubjectTopic[]> {

        const subject = await subjectService.getSubjectById(subjectId);
        if (!subject) {
            throw new CustomError(HttpStatusCode.BadRequest, "Subject Not Found");
        }

        const topic = await topicService.getTopicById(topicId);
        if (!topic) {
            throw new CustomError(HttpStatusCode.BadRequest, "Topic Not Found");
        }

        return this.subjectTopicRepo.find({
            where: {
                subject: { id: subjectId },
                topic: { id: topicId },
            },
            relations: {
                subject: true,
                topic: true,
            },
        });
    }
}

export const subjectTopicService = new SubjectTopicService();