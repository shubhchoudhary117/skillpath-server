import examNodeService from "@src/modules/exam-node/exam-node.service";
import { CreateSubjectDto } from "../dtos/create-subject.dto";
import { Subject } from "../entities/subject.entity";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";
import { SubjectRepository } from "../repositories/subject.repository";
import { AppDataSource } from "@src/configuration/database";



class SubjectService {
    private readonly subjectRepo: SubjectRepository;
    constructor() {
        this.subjectRepo = new SubjectRepository(AppDataSource);
    }

    public async createSubject(payload: CreateSubjectDto): Promise<Subject> {
        const exam = await examNodeService.getExamTreeById(payload.examType);
        if (!exam) {
            throw new CustomError(HttpStatusCode.BadRequest, "Exam Not Found");
        }
        const existExam = await this.subjectRepo.findOne({
            where: { name: payload.name, exam: { id: payload.examType } }
        })
        if (existExam) {
            throw new CustomError(HttpStatusCode.Conflict, "Duplicate Subject Creation");
        }
        const data = {
            name: payload.name,
            exam: exam,
            code: payload.code,
            status: payload.status
        }
        return await this.subjectRepo.create(data);
    }

    public async getAllSubjects(): Promise<Subject[]> {
        const result = await this.subjectRepo.createQueryBuilder("subject")
            .leftJoin("subject.exam", "exam")
            .addSelect(['exam.id', 'exam.name'])
            .getMany();
        return result;
    }

    public async getSubjectById(id: string): Promise<Subject> {
        const sub = await this.subjectRepo.findById(id);
        if (!sub) {
            throw new CustomError(HttpStatusCode.BadRequest, "Subject Not Found")
        }
        return sub;
    }

    public async getSubjectsForSelect(): Promise<Subject[]> {
        return this.subjectRepo.createQueryBuilder("sub")
            .select(['sub.id', 'sub.name'])
            .getMany();
    }
}

export const subjectService = new SubjectService();