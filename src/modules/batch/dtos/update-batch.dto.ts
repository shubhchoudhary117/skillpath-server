import { Language } from "@src/modules/user/entities/user.entity";
import { Type } from "class-transformer";
import { Allow, IsArray, IsBoolean, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, ValidateNested } from "class-validator";
import { CreateBatchFeaturesDto } from "./request/create-batch-features.dto";
import { CreateBatchFQQs, CreateBatchIncludeDto } from "./create-batch.dto";
import { CreateBatchPhaseDto } from "./create-batch-phase.dto";
import { BatchDetail } from "../entities/batch-details.entity";
import { CreateBatchDetailDto } from "./create-batch-detail.dto";
import { ToBoolean } from "@src/common/transformers/string-to-boolean.transfarmer";




export class UpdateBatchDto {
  @IsNotEmpty()
  @IsString()
  name!: string

  @IsNotEmpty()
  @IsString()
  title!: string

  @IsNotEmpty()
  @IsUUID()
  examId!: string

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

  @IsOptional()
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
  @Type(() => CreateBatchPhaseDto)
  phases?: CreateBatchPhaseDto[];


  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateBatchDetailDto)
  details?: CreateBatchDetailDto[];


  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateBatchFeaturesDto)
  features?: CreateBatchFeaturesDto[];

  @Allow()
  thumbnail?: any;

  @IsEnum(Language)
  @IsNotEmpty()
  language!: Language
}