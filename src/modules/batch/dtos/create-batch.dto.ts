import { Language } from "@src/modules/user/entities/user.entity";
import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, ValidateNested } from "class-validator";
import { CreateBatchFeaturesDto } from "./request/create-batch-features.dto";
import { CreateBatchPhaseDto } from "./create-batch-phase.dto";
import { BatchDetail } from "../entities/batch-details.entity";
import { CreateBatchDetailDto } from "./create-batch-detail.dto";
import { ToBoolean } from "@src/common/transformers/string-to-boolean.transfarmer";


export class CreateBatchIncludeDto {
    @IsNotEmpty()
    title!: string;
}

export class CreateBatchFQQs {
    @IsNotEmpty()
    question!: string;

    @IsNotEmpty()
    answer!: string;
}


export class CreateBatchDto {
    @IsNotEmpty()
    @IsString()
    name!: string

    @IsNotEmpty()
    @IsUUID()
    examId!:string

    @IsNotEmpty()
    @IsString()
    title!: string

    @IsNotEmpty()
    @IsString()
    description!: string

    @IsNotEmpty()
    @Type(() => Number)
    @IsNumber()
    originalPrice!: number

    @IsNotEmpty()
    @Type(() => Number)
    @IsNumber()
    sellingPrice!: number


    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    discountPercent!: number

    @IsNotEmpty()
    @IsDateString()
    startDate!: string

    @IsOptional()
    @IsString()
    targetYear!: string


    @IsNotEmpty()
    @IsDateString()
    endDate!: string

    @IsNotEmpty()
    @IsDateString()
    validityDate!: string

    @IsNotEmpty()
    @Type(() => Boolean)
    @IsBoolean()
    @ToBoolean()
    status!: boolean;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateBatchIncludeDto)
    includes?: CreateBatchIncludeDto[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateBatchFQQs)
    faqs?: CreateBatchFQQs[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateBatchFeaturesDto)
    features?: CreateBatchFeaturesDto[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateBatchPhaseDto)
    phases?: CreateBatchPhaseDto[];


    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateBatchDetailDto)
    details?: CreateBatchDetailDto[];

    @IsOptional()
    @IsUUID()
    courseId!: string

    @IsEnum(Language)
    @IsNotEmpty()
    language!: Language
}