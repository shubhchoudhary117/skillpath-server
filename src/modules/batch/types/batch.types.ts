import { ExamNode } from "@src/modules/exam-node/exam-node.entity";
import { Batch } from "../entities/batch.entity";
import { BatchInclude } from "../entities/batch-includes.entity";
import { BatchDetail } from "../entities/batch-details.entity";
import { BatchFAQ } from "../entities/batch-faqs.entity";
import { BatchPhase } from "../entities/batch-phase.entity";


export interface GetBatchByExamResponse{
    batches:Batch[],
    exam:ExamNode
}


export interface BatchWithAllChilds{
    batch:Batch,
    includes:BatchInclude[],
    moreDetails:BatchDetail[],
    faqs:BatchFAQ[],
    phases:BatchPhase[]
}