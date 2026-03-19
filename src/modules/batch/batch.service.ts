import { CustomError } from "@src/Errors/CustomError";
import courseService from "../courses/course.service";
import { Batch } from "./entities/batch.entity";
import { HttpStatusCode } from "axios";
import { CreateBatchDto } from "./dtos/create-batch.dto";
import { BatchRepository } from "./repositories/batch.repository";
import { AppDataSource } from "@src/configuration/database";
import HTTP_STATUS_CODES from "@src/common/constants/HTTP_STATUS_CODES";
import { BatchInclude } from "./entities/batch-includes.entity";
import { CreateBatchIncludesDto } from "./dtos/create-batch-includes.dto";
import { BatchIncludeRepository } from "./repositories/batch-include.repository";
import { BatchPhase } from "./entities/batch-phase.entity";
import { CreateBatchPhaseDto } from "./dtos/create-batch-phase.dto";
import { BatchPhasesRepository } from "./repositories/batch-phases.repository";
import { title } from "node:process";
import { BatchPhasePoint } from "./entities/batch-phase-points.entity";
import { CreateBatchPhasePointDto } from "./dtos/create-batch-phase-point.dto";
import { BatchPhasesPointRepository } from "./repositories/batch-phase-point.repository";
import { CreateBatchFAQsDto } from "./dtos/create-batch-faqs.dto";
import { BatchFAQsRepository } from "./repositories/batch-faqs.repository";
import { BatchFAQ } from "./entities/batch-faqs.entity";
import { CreateBatchDetailDto } from "./dtos/create-batch-detail.dto";
import { BatchDetail } from "./entities/batch-details.entity";
import { BatchDetailsRepository } from "./repositories/batch-details.repository";
import { Course } from "../courses/entities/Course.entity";
import { ExamNode } from "../exam-node/exam-node.entity";
import userService from "../user/services/user.service";
import { UserRepository } from "../user/repositories/user.repository";
import User from "../user/entities/user.entity";
import { DataSource } from "typeorm";
import { BatchWithAllChilds, GetBatchByExamResponse } from "./types/batch.types";
import { uploadImageToCloudinary } from "@src/services/cloudServices/cloudnary.service";
import { BatchWithChildsResponseDto } from "./dtos/response/batch-with-childs.response.dto";
import { BatchFeatures } from "./entities/batch-features.entity";
import { UpdateBatchDto } from "./dtos/update-batch.dto";

type RelationMapping = {
    includes: "includes";
    features: "features";
    phases: "phases";
    faqs: "faqs";
};


class BatchService {
    private readonly batchRepo: BatchRepository;
    private readonly batchIncludeRepo: BatchIncludeRepository;
    private readonly batchPhaseRepo: BatchPhasesRepository;
    private readonly batchPhasePointRepo: BatchPhasesPointRepository;
    private readonly batchFaqsRepo: BatchFAQsRepository;
    private readonly batchDetailRepo: BatchDetailsRepository;
    private readonly userRepo: UserRepository;

    constructor() {
        this.batchRepo = new BatchRepository(AppDataSource)
        this.batchIncludeRepo = new BatchIncludeRepository(AppDataSource);
        this.batchPhaseRepo = new BatchPhasesRepository(AppDataSource);
        this.batchPhasePointRepo = new BatchPhasesPointRepository(AppDataSource);
        this.batchFaqsRepo = new BatchFAQsRepository(AppDataSource);
        this.batchDetailRepo = new BatchDetailsRepository(AppDataSource);
        this.userRepo = new UserRepository(AppDataSource);
    }

    public async createBatch(payload: CreateBatchDto, file: Express.Multer.File): Promise<Batch> {
        return AppDataSource.transaction(async (manager) => {
            const examNode = await manager.findOne(ExamNode, { where: { id: payload.examId } });
            if (!examNode) {
                throw new CustomError(HttpStatusCode.BadRequest, "Exam Node Not Found");
            }

            const existBatch = await manager.findOne(Batch, {
                where: {
                    name: payload.name,
                    validityDate: new Date(payload.validityDate),
                    exam: { id: examNode.id }
                }
            });

            if (existBatch) {
                throw new CustomError(HttpStatusCode.BadRequest, "Batch Already Exists");
            }

            // Upload image to cloudnary
            const batchBanner = await uploadImageToCloudinary(file, {
                folder: "batches/thumbnails",
            });


            const batch = manager.create(Batch, {
                name: payload.name,
                startDate: new Date(payload.startDate),
                endDate: new Date(payload.endDate),
                targetYear: parseInt(payload.targetYear),
                validityDate: new Date(payload.validityDate),
                originalPrice: payload.originalPrice,
                sellingPrice: payload.sellingPrice,
                status: payload.status ?? false,
                thumbnail: batchBanner.url,
                discountPercent: payload.discountPercent,
                title: payload.title,
                description: payload.description,
                language: payload.language,
                exam: examNode,
            });

            if (payload.includes?.length) {
                batch.includes = payload.includes.map(inc => manager.create(BatchInclude, inc));
            }

            if (payload.features?.length) {
                batch.features = payload.features.map((fea => manager.create(BatchFeatures, fea)));
            }

            if (payload.details?.length) {
                batch.details = payload.details.map((det => manager.create(BatchDetail, { label: det.label, value: det.value })));
            }

            if (payload.phases?.length) {
                batch.phases = payload.phases.map((pha => manager.create(BatchPhase, pha)));
            }

            if (payload.faqs?.length) {
                batch.faqs = payload.faqs.map((fa => manager.create(BatchFAQ, fa)));
            }

            return await manager.save(batch);

        });
    }


    public async updateBatch(
        batchId: string,
        dto: UpdateBatchDto,
        file?: Express.Multer.File
    ): Promise<Batch> {
        console.log(dto)

        return AppDataSource.transaction(async (manager) => {

            //  Fetch batch with necessary relations
            const batch = await manager.findOne(Batch, {
                where: { id: batchId },
                relations: ["includes", "features", "phases", "faqs", "exam", "details"],
            });

            if (!batch) throw new CustomError(HttpStatusCode.BadRequest, "Batch not found");

            // check exam
            if (dto.examId) {
                const exam = await manager.findOne(ExamNode, { where: { id: dto.examId } });
                if (!exam) throw new CustomError(HttpStatusCode.BadRequest, "Exam not found");
                batch.exam = exam;
            }

            // if banner is updating
            if (file) {
                const result = await uploadImageToCloudinary(file, { folder: "batches/thumbnails" });
                batch.thumbnail = result.url;
            }

            console.log("dto------------------", dto)


            // Scalar fields update
            const scalarFields: (keyof Batch)[] = [
                "name",
                "title",
                "description",
                "startDate",
                "endDate",
                "validityDate",
                "originalPrice",
                "sellingPrice",
                "discountPercent",
                "status",
                "language",
                "targetYear",
                "status"
            ];

            scalarFields.forEach((key) => {
                if (dto[key as keyof UpdateBatchDto] !== undefined) {
                    if (["startDate", "endDate", "validityDate"].includes(key)) {
                        (batch as any)[key] = dto[key as keyof UpdateBatchDto]
                            ? new Date(dto[key as keyof UpdateBatchDto] as string)
                            : null;
                    } else {
                        batch[key] = dto[key as keyof UpdateBatchDto] as never;
                    }
                }
            });


            //  Includes
            if (dto.includes !== undefined) {
                await manager.delete(BatchInclude, { batch: { id: batchId } });
                batch.includes = dto.includes.map((inc) => manager.create(BatchInclude, { ...inc, batch }));
            }

            // Features
            if (dto.features !== undefined) {
                await manager.delete(BatchFeatures, { batch: { id: batchId } });
                batch.features = dto.features.map((f) => manager.create(BatchFeatures, { ...f, batch }));
            }

            // Phases
            if (dto.phases !== undefined) {
                await manager.delete(BatchPhase, { batch: { id: batchId } });
                batch.phases = dto.phases.map((p) => manager.create(BatchPhase, { ...p, batch }));
            }

            //  FAQs
            if (dto.faqs !== undefined) {
                await manager.delete(BatchFAQ, { batch: { id: batchId } });
                batch.faqs = dto.faqs.map((f) => manager.create(BatchFAQ, { ...f, batch }));
            }

            // details
            if (dto.details !== undefined) {
                console.log("details-----------------", dto.details)
                await manager.delete(BatchDetail, { batch: { id: batchId } });
                batch.details = dto.details.map((f) => manager.create(BatchDetail, { ...f, batch }));
            }


            return manager.save(batch);
        });
    }



    public async createBatchIncludes(batchId: string, payload: CreateBatchIncludesDto): Promise<BatchInclude | null> {

        const batch = await this.batchRepo.findById(batchId);

        if (!batch) {
            throw new CustomError(HttpStatusCode.NotFound, "Batch not found");
        }

        const exist = await this.batchIncludeRepo.findOne({
            where: { title: payload.text }
        })

        if (exist) {
            throw new CustomError(HttpStatusCode.BadRequest, "Batch Include Already Exist")
        }

        const newBatchIncludes = new BatchInclude();

        newBatchIncludes.title = payload.text;
        newBatchIncludes.batch = batch;

        return await this.batchIncludeRepo.create(newBatchIncludes);
    }

    public async createBatchFAQs(batchId: string, payload: CreateBatchFAQsDto): Promise<BatchFAQ | null> {

        const batch = await this.batchRepo.findById(batchId);

        if (!batch) {
            throw new CustomError(HttpStatusCode.NotFound, "Batch not found");
        }

        const exist = await this.batchFaqsRepo.findOne({
            where: {
                question: payload.question,
                answer: payload.answer
            }
        })

        if (exist) {
            throw new CustomError(HttpStatusCode.BadRequest, "Batch FAQs Include Already Exist")
        }

        const newFaqs = new BatchFAQ();
        newFaqs.question = payload.question;
        newFaqs.answer = payload.answer;
        newFaqs.batch = batch;

        return await this.batchFaqsRepo.create(newFaqs);
    }



    public async createBatchPhase(batchId: string, payload: CreateBatchPhaseDto): Promise<BatchPhase | null> {

        const batch = await this.batchRepo.findById(batchId);

        if (!batch) {
            throw new CustomError(HttpStatusCode.NotFound, "Batch not found");
        }

        const existPhase = await this.batchPhaseRepo.findPhaseByData({
            title: payload.title,
            startDate: new Date(payload.startDate),
            endDate: new Date(payload.endDate)
        })

        if (existPhase) {
            throw new CustomError(HttpStatusCode.BadRequest, "Batch Phase Already Exist")
        }

        const newBatchPhase = new BatchPhase();
        newBatchPhase.title = payload.title;
        newBatchPhase.startDate = new Date(payload.startDate);
        newBatchPhase.endDate = new Date(payload.endDate)
        newBatchPhase.batch = batch;

        return await this.batchPhaseRepo.create(newBatchPhase);
    }


    public async createBatchPhasePoint(batchPhaseId: string, payload: CreateBatchPhasePointDto): Promise<BatchPhasePoint | null> {
        const batchPhase = await this.batchPhaseRepo.findById(batchPhaseId);

        if (!batchPhase) {
            throw new CustomError(HttpStatusCode.NotFound, "Batch Phase not found");
        }

        const existPhase = await this.batchPhasePointRepo.getPhasePointByData({ description: payload.description })

        if (existPhase) {
            throw new CustomError(HttpStatusCode.BadRequest, "Batch Phase Point Already Exist")
        }

        const newPhasePoint = new BatchPhasePoint();
        newPhasePoint.description = payload.description;
        newPhasePoint.phase = batchPhase;

        return this.batchPhasePointRepo.create(newPhasePoint);
    }


    public async createBatchDetails(batchId: string, payload: CreateBatchDetailDto): Promise<BatchDetail | null> {
        const batch = await this.batchRepo.findById(batchId);

        if (!batch) {
            throw new CustomError(HttpStatusCode.NotFound, "Batch not found");
        }

        const exist = await this.batchDetailRepo.findDetailsByData({
            label: payload.label, value: payload.value
        }
        )

        if (exist) {
            throw new CustomError(HttpStatusCode.BadRequest, "Batch Details Already Exist")
        }

        const newBatchDetail = new BatchDetail();
        newBatchDetail.label = payload.label;
        newBatchDetail.value = payload.value;
        newBatchDetail.batch = batch;

        return await this.batchDetailRepo.create(newBatchDetail);
    }


    public async getAllBatches(includeInactive: boolean = false): Promise<Batch[]> {
        if (includeInactive) {
            return this.batchRepo.findAll();
        }
        return this.batchRepo.findAllActive();
    }

    public async getBatchesByUserExam(userId: string): Promise<GetBatchByExamResponse> {
        const user = await this.userRepo.findUserWithSelectedExam(userId)
        if (!user) {
            throw new CustomError(HTTP_STATUS_CODES.Unauthorized, "User not found");
        }
        const examId = user?.selectedExamNodes[0]?.id;
        let batches: Batch[] = await this.batchRepo.findBatchesByExamId(examId);
        return { batches: batches, exam: user.selectedExamNodes[0] };
    }



    public async getBatchWithAllChilds(batchId: string): Promise<BatchWithChildsResponseDto> {
        const batch = await this.batchRepo.findBatchWithAllChilds(batchId);
        if (!batch) {
            throw new CustomError(HttpStatusCode.NotFound, "Batch not found");
        }
        return {
            batch: {
                id: batch.id,
                name: batch.name,
                title: batch.title,
                description: batch.description,
                startDate: batch.startDate?.toISOString() ?? "",
                endDate: batch.endDate?.toISOString() ?? "",
                validityDate: batch.validityDate?.toISOString() ?? "",
                status: batch.status,
                thumbnail: batch.thumbnail ?? '',
                originalPrice: batch.originalPrice,
                sellingPrice: batch.sellingPrice,
                discountPercent: batch.discountPercent,
                language: batch.language,
            },
            includes: batch.includes?.map(i => ({
                id: i.id,
                title: i.title,
            })) ?? [],

            faqs: batch.faqs?.map(f => ({
                id: f.id,
                question: f.question,
                answer: f.answer,
            })) ?? [],

            details: batch.details?.map(d => ({
                id: d.id.toString(),
                label: d.label,
                value: d.value,
            })) ?? [],

            phases: batch.phases?.map(p => ({
                id: p.id.toString(),
                title: p.title,
                startDate: p.startDate.toISOString(),
                endDate: p.endDate.toISOString(),
            })) ?? [],

            features: batch.features?.map(f => ({
                id: f.id,
                title: f.title,
            })) ?? []
        };
    }

    public async getBatchById(id: string): Promise<Batch> {
        const batch = await this.batchRepo.findOne({
            where: { id: id },
            relations: { exam: true, includes: true, faqs: true, features: true, details: true, phases: true }
        })
        console.log(batch)
        if (!batch) {
            throw new CustomError(HTTP_STATUS_CODES.BadRequest, "Batch Not Found");
        }
        return batch;
    }

}

export default new BatchService();