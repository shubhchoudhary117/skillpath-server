import { BaseRepository } from "@src/shared/repositories/base.repository";
import { ExamNode } from "./exam-node.entity";
import { DataSource, FindOptionsWhere, Repository } from "typeorm";

class ExamNodeRepository extends BaseRepository<ExamNode> {
 

    constructor(dataSource: DataSource) {
        super(ExamNode,dataSource);
    }

  

    public async save(node: ExamNode): Promise<ExamNode> {
        return this.repo.save(node);
    }

    public async find(): Promise<ExamNode[]> {
        const roots = await this.repo.find({
            where: { isRoot: true },
            relations: ["children", "children.children"],
            order: { displayOrder: "ASC" },
        });

        return roots;
    }

    public async findById(id: string): Promise<ExamNode> {
        const exam = await this.repo.findOne({
            where: {
                id,
            },
            relations: ['children'],
        });

        if (!exam) {
            throw new Error('Exam not found');
        }
        return exam;
    }

}

export default ExamNodeRepository;
