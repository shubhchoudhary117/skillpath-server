import examNodeService from "@src/modules/exam-node/exam-node.service";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import { AppDataSource } from "@src/configuration/database";
import { TopicsRepository } from "../repositories/topics.repository";
import { Topic } from "../entities/topic.entity";
import { subjectService } from "../../subjects/services/subject.service";
import { CreateTopicDto } from "../dtos/create-topic.dto";



class TopicService {
    private readonly topicRepo: TopicsRepository;
    constructor() {
        this.topicRepo = new TopicsRepository(AppDataSource);
    }

    public async createTopic(payload: CreateTopicDto): Promise<Topic> {
        const subject = await subjectService.getSubjectById(payload.subjectId)
        if (!subject) {
            throw new CustomError(HttpStatusCode.BadRequest, "Subject Not Found");
        }
        const exsitTopic = await this.topicRepo.findOne({
            where: { name: payload.name, subject: { id: payload.subjectId } }
        })
        if (exsitTopic) {
            throw new CustomError(HttpStatusCode.Conflict, "Duplicate Topic Creation");
        }
        const data = {
            name: payload.name,
            subject: subject,
            code: payload.code,
            status: payload.status
        }
        return await this.topicRepo.create(data);
    }

    public async getAllTopics(): Promise<Topic[]> {
        const result = await this.topicRepo.createQueryBuilder("topic")
            .leftJoin("topic.subject", "subject")
            .addSelect(['subject.id', 'subject.name'])
            .getMany();
        return result;
    }

    public async getTopicById(id: string): Promise<Topic> {
        const topic = await this.topicRepo.findOne({
            where: { id: id }
        })
        if (!topic) {
            throw new CustomError(HttpStatusCode.BadRequest, "Topic Not Found")
        }
        return topic;
    }

    public async getTopicsForSelect(): Promise<Topic[]> {
        return await this.topicRepo.createQueryBuilder("topic")
            .select(['topic.id', 'topic.name'])
            .getMany();

    }

    public async getTopicsOfSubject(subjectId: string): Promise<Topic[]> {
        return await this.topicRepo.createQueryBuilder("topic")
            .where("topic.subject=:subjectId", { subjectId })
            .getMany();
    }
}

export const topicService = new TopicService();