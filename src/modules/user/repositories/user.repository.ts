import { DataSource, Repository } from 'typeorm';
import { BaseRepository } from '@src/shared/repositories/base.repository';
import User from '../entities/user.entity';
import { ExamNode } from '@src/modules/exam-node/exam-node.entity';

export class UserRepository extends BaseRepository<User> {


    constructor(dataSource: DataSource) {
        super(User, dataSource);
    }

    async createUser(payload: Partial<User>): Promise<User> {
        const user = this.repo.create(payload);
        return await this.repo.save(user);
    }

    async createUserWithName(payload: Partial<User>): Promise<User> {
        const user = this.repo.create(payload);
        return await this.repo.save(user);
    }

    async findByMobile(mobile: string): Promise<User | null> {
        return this.repo.findOne({ where: { mobile } });
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.repo.findOne({ where: { email } });
    }

    async findByIdAndUpdate(id: string, payload: Partial<User>): Promise<User | null> {
        await this.repo.update(id, payload);
        return null
    }

    async findByUserid(userId: string): Promise<User | null> {
        const qb = this.repo.createQueryBuilder("user")
            .leftJoin("user.selectedExamNodes", "exam");
        qb.where("user.id = :userId", { userId });
        qb.addSelect(["exam.id", "exam.name", "exam.type"]);
        return qb.getOne();
    }


    public async findUserWithSelectedExam(userId: string): Promise<User | null> {
        const user = this.repo.findOne({
            where: { id: userId },
            relations: {
                selectedExamNodes: true,
            },
        });
        return user;
    }





}


