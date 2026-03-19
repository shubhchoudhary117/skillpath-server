import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "@src/utils/codes/httpStatusCode";
import { AppDataSource } from "@src/configuration/database";
import { ExamNode } from "../../exam-node/exam-node.entity";
import { UpdateUserExamDto } from "../dto/UpdateUserExamDto";
import examNodeService from "../../exam-node/exam-node.service";
import { UserRepository } from "../repositories/user.repository";
import User from "../entities/user.entity";
import { UpdateUserBasicProfileDto } from "../dto/update-user-basic-profile.dto";


class UserService {
    private readonly userRepo: UserRepository;
    constructor() {
        this.userRepo = new UserRepository(AppDataSource);
    }

    public async updateUser(id: string, payload: Partial<UpdateUserBasicProfileDto>): Promise<User | null> {
        const user = await this.userRepo.findById(id);
        if (!user) {
            throw new CustomError(HttpStatusCode.NOT_FOUND, "User not found")
        }
        await this.userRepo.findByIdAndUpdate(id, { ...payload, is_profile_completed: true });
        const updatedUser = await this.userRepo.findById(id);
        return updatedUser;
    }

    public async getUser(userid: string): Promise<User | null> {
        let user = await this.userRepo.findByUserid(userid);
        if (!user) {
            throw new CustomError(HttpStatusCode.NOT_FOUND, "User not found")
        }
        return user;
    }


    public async updateUserExamDetails(userId: string, dto: UpdateUserExamDto): Promise<any> {
        const user = await this.userRepo.findById(userId);
        if (!user) {
            throw new CustomError(HttpStatusCode.NOT_FOUND, "User not found");
        }
        const exam = await examNodeService.getExamTreeById(dto.examId);

        if (!exam) {
            throw new CustomError(HttpStatusCode.NOT_FOUND, "Exam Not Found");
        }
        user.selectedExamNodes = [exam];
        user.is_exam_selected = true;
        await this.userRepo.save(user);

        return {
            exam:
            {
                id: exam.id,
                name: exam.name,
                type: exam.type,
                key: exam.key,
                value: exam.value
            },
            is_exam_selected: true
        }
    }


    public async getUserById(id: string): Promise<User | null> {
        const user = await this.userRepo.findById(id);
        if (!user) {
            throw new CustomError(HttpStatusCode.NOT_FOUND, "User not found");
        }
        return user;
    }

    public async getUserSelectedExams(userId: string): Promise<ExamNode[] | null> {
        const user = await this.userRepo.findOne({
            where:{id:userId},
            relations: { selectedExamNodes: true }
        });
        if (!user) {
            throw new CustomError(HttpStatusCode.NOT_FOUND, "User not found");
        }
        return user.selectedExamNodes;
    }




}

export default new UserService();