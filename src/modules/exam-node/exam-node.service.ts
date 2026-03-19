import { AppDataSource } from "@src/configuration/database";
import { ExamNode } from "./exam-node.entity";
import ExmaNodeRepository from "./exam-node.repositoryt";
import { DataSource } from "typeorm";
import { ExamNodeTree, GetSubExamsResponse } from "./types/exam-node.types";
import { GetSubExamsDto } from "./dto/GetExamSubExams.dto";
import ExamNodeRepository from "./exam-node.repositoryt";
import { uploadImageToCloudinary } from "@src/services/cloudServices/cloudnary.service";
import { ExamTreeMode } from "./enum/exams-tree-query.enum";
import { UpdateExamNodeDto } from "./dto/update-exam.dto";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";


class ExamNodeService {
    private readonly examNodeRepo;
    private examNodeRepository;
    constructor() {
        this.examNodeRepo = new ExmaNodeRepository(AppDataSource);
        this.examNodeRepository = AppDataSource.getRepository(ExamNode);
    }

    public async createExamNode(payload: any, file: Express.Multer.File): Promise<ExamNode[]> {
        let parentNode: ExamNode | null = null;
        if (payload.parentId) {
            parentNode = await this.examNodeRepository.findOne({
                where: { id: payload.parentId },
            });
            if (!parentNode) {
                throw new Error("Parent node not found");
            }
        }
        const isRoot = !parentNode;
        const hasChild = payload.hasChild ?? false;
        const examIcon = await uploadImageToCloudinary(file, {
            folder: "exams/icons",
        });


        const node = this.examNodeRepository.create({
            ...payload,
            icon: examIcon.url,
            parent: parentNode || null,
            isRoot,
            hasChild,
        });

        return await this.examNodeRepository.save(node);
    }


    public async updateExam(
        id: string,
        payload: UpdateExamNodeDto,
        file?: Express.Multer.File
    ): Promise<ExamNode> {

        const existingNode = await this.examNodeRepository.findOne({
            where: { id },
            relations: ['parent'],
        });

        if (!existingNode) {
            throw new Error('Exam node not found');
        }

        /* ---------- Parent Handling ---------- */
        let parentNode = existingNode.parent;
        const parentId = payload.parentId;
        if (
            parentId === null ||
            parentId === undefined ||
            parentId === '' ||
            parentId === '— No Parent (Root Exam) —'
        ) {
            parentNode = null;
        }
        else {
            const parent = await this.examNodeRepository.findOne({
                where: { id: parentId },
            });

            if (!parent) {
                throw new Error('Parent node not found');
            }

            parentNode = parent;
        }


        /* ---------- Icon Upload ---------- */
        if (file) {
            const uploaded = await uploadImageToCloudinary(file, {
                folder: 'exams/icons',
            });
            existingNode.icon = uploaded.url;
        }

        /* ---------- Scalar Fields (WHITELIST) ---------- */
        const SCALAR_FIELDS: (keyof ExamNode)[] = [
            'name',
            'type',
            'key',
            'value',
            'hasChild',
            'isOptional',
            'isMultiSelect',
            'uiType',
            'displayOrder',
            'title',
            'description',
            'meta',
            'metaData',
            'status',
            'category',
        ];

        SCALAR_FIELDS.forEach((key) => {
            if (payload[key as keyof UpdateExamNodeDto] !== undefined) {
                existingNode[key] = payload[key as keyof UpdateExamNodeDto] as never;
            }
        });

        /* ---------- Derived Fields (SERVER CONTROLLED) ---------- */
        if (payload.parentId !== undefined) {
            existingNode.parent = parentNode;
            existingNode.isRoot = parentNode ? false : true;
        }

        return await this.examNodeRepository.save(existingNode);
    }



    async getExamTree(mode: ExamTreeMode) {
        console.log('Mode:', mode);

        switch (mode) {
            case ExamTreeMode.PARENT:
                return this.getOnlyParents();

            case ExamTreeMode.CATEGORY:
                console.log("CATEGORY MODE SELECTED");
                return this.getCategoryWise();

            case ExamTreeMode.TREE:
                return this.getFullTree();

            case ExamTreeMode.ALL:
                return this.getAllExams();

            default:
                return this.getFullTree();
        }
    }


    private async getOnlyParents() {
        return this.examNodeRepository
            .createQueryBuilder('node')
            .where('node.status = :status', { status: 'ACTIVE' })
            .andWhere('node.parentId IS NULL')
            .orderBy('node.displayOrder', 'ASC')
            .getMany();
    }

    private async getFullTree() {
        const roots = await this.examNodeRepository
            .createQueryBuilder('node')
            .leftJoinAndSelect('node.children', 'children')
            .where('node.status = :status', { status: 'ACTIVE' })
            .andWhere('node.parentId IS NULL')
            .orderBy('node.displayOrder', 'ASC')
            .getMany();

        return roots.map(node => ({
            ...node,
            children: node.children ?? [],
        }));
    }

    private async getCategoryWise() {
        const nodes = await this.examNodeRepository
            .createQueryBuilder('node')
            .leftJoinAndSelect('node.children', 'children')
            .where('node.status = :status', { status: 'ACTIVE' })
            .andWhere('node.parentId IS NULL')
            .orderBy('node.displayOrder', 'ASC')
            .getMany();

        const grouped: Record<string, ExamNode[]> = {};

        for (const node of nodes) {
            if (!grouped[node.category]) grouped[node.category] = [];

            grouped[node.category].push({
                ...node,
                children: node.children ?? [],
            });
        }
        return {
            popularExams: grouped['POPULAR_EXAM'] ?? [],
            allExams: grouped['ALL_EXAM'] ?? [],
            modeExams: grouped['MODE'] ?? [],
        };
    }

    private async getAllExams() {
        const nodes = await this.examNodeRepository
            .createQueryBuilder('node')
            .leftJoinAndSelect('node.children', 'children')
            .where('node.parentId IS NULL')
            .orderBy('node.displayOrder', 'ASC')
            .getMany();

        const grouped: Record<string, ExamNode[]> = {};

        for (const node of nodes) {
            if (!grouped[node.category]) grouped[node.category] = [];

            grouped[node.category].push({
                ...node,
                children: node.children ?? [],
            });
        }
        return {
            popularExams: grouped['POPULAR_EXAM'] ?? [],
            allExams: grouped['ALL_EXAM'] ?? [],
            modeExams: grouped['MODE'] ?? [],
        };
    }

    async getFinalLeafExamsForSelect() {
        return this.examNodeRepository.query(`
        WITH RECURSIVE tree AS (
    SELECT
        node.id,
        node.name,
        node."parentId",
        node.id AS exam_id,
        node.name AS exam_name
    FROM exam_nodes node
    WHERE NOT EXISTS (
        SELECT 1 FROM exam_nodes child
        WHERE child."parentId" = node.id
    )

    UNION ALL

    SELECT
        parent.id,
        parent.name,
        parent."parentId",
        tree.exam_id,
        tree.exam_name
    FROM exam_nodes parent
    INNER JOIN tree
        ON tree."parentId" = parent.id
)
SELECT
    exam_id AS "examId",
    exam_name AS "examName",
    MAX(CASE WHEN "parentId" IS NULL THEN name END) AS "examCategory",
    CONCAT(
        MAX(CASE WHEN "parentId" IS NULL THEN name END),
        ' – ',
        exam_name
    ) AS "displayName"
FROM tree
GROUP BY exam_id, exam_name
ORDER BY "examCategory", "examName";
    `);
    }

    public async getExamsForParentSelect() {
        return this.examNodeRepository.query(`
        WITH RECURSIVE tree AS (
            SELECT
                node.id,
                node.name,
                node."parentId",
                node.id AS exam_id,
                node.name AS exam_name
            FROM exam_nodes node
            WHERE node.status = 'ACTIVE'
            AND node.has_child=true

            UNION ALL

            SELECT
                parent.id,
                parent.name,
                parent."parentId",
                tree.exam_id,
                tree.exam_name
            FROM exam_nodes parent
            INNER JOIN tree
                ON tree."parentId" = parent.id
        )
        SELECT
            exam_id AS "examId",
            exam_name AS "examName",
            MAX(CASE WHEN "parentId" IS NULL THEN name END) AS "examCategory",
            CASE
                WHEN MAX(CASE WHEN "parentId" IS NULL THEN name END) IS NOT NULL
                THEN CONCAT(
                    MAX(CASE WHEN "parentId" IS NULL THEN name END),
                    ' – ',
                    exam_name
                )
                ELSE exam_name
            END AS "displayName"
        FROM tree
        GROUP BY exam_id, exam_name
        ORDER BY "displayName";
    `);
    }


    public async getExamTreeById(id: string): Promise<ExamNode> {
        let exam = await this.examNodeRepo.findById(id);
        console.log(exam)
        return exam;
    }

    public async getSubExamsOfExam(payload: GetSubExamsDto): Promise<GetSubExamsResponse> {
        const { status, examId } = payload;
        const qb = this.examNodeRepository.createQueryBuilder('node')
            .where('node.parentId=:examId', { examId })
            .orderBy('node.display_orderz', 'ASC');

        if (status === 'ACTIVE') {
            qb.andWhere('node.status = :status', { status: 'ACTIVE' });
        }

        const parentExam = await this.examNodeRepository.findOne({
            where: { id: payload.examId },
            select: ['id', 'name', 'title', 'description']
        });
        const children = await qb.getMany();


        return { children, parentExam }
    }


    public async deleteExam(examId: string): Promise<void> {
        const exam = await this.examNodeRepo.findOne({ where: { id: examId } })
        if (!exam) {
            throw new CustomError(HttpStatusCode.BadRequest, "Exam Not found")
        }
        await this.examNodeRepo.remove(exam)
    }

}

export default new ExamNodeService();