import { BatchDetailResponseDto, BatchFaqResponseDto, BatchFeaturesResponseDto, BatchIncludeResponseDto, BatchPhaseResponseDto } from "./batch-nested.response.dto";

export interface BatchWithChildsResponseDto {
    batch: {
        id: string;
        name: string;
        title: string;
        description: string;
        startDate: string | null;
        endDate: string | null;
        validityDate: string | null;
        status: boolean;
        thumbnail: string;
        originalPrice: number;
        sellingPrice: number;
        discountPercent: number;
        language: string;
    }
    includes: BatchIncludeResponseDto[];
    faqs: BatchFaqResponseDto[];
    details: BatchDetailResponseDto[];
    phases: BatchPhaseResponseDto[];
    features:BatchFeaturesResponseDto[]
}