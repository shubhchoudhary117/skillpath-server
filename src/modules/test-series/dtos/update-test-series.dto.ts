
import { Type } from "class-transformer";
import { Allow, IsArray, IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, ValidateNested } from "class-validator";
import { CreateTestSeriesDetailsDto, CreateTestSeriesFAQsDto, CreateTestSeriesIncludeDto } from "./create-test-series.dto";


export class UpdateTestSeriesDto {
    @IsOptional()
    @IsString()
    title!: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    originalPrice!: number

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    sellingPrice!: number


    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    discountPercent!: number

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    validityDays!: number;

    @IsOptional()
    @IsUUID()
    examId!: string;

    @Allow()
    thumbnail?: any;

    @IsOptional()
    @IsBoolean()
    status?: boolean;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateTestSeriesIncludeDto)
    includes?: CreateTestSeriesIncludeDto[];


    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateTestSeriesFAQsDto)
    faqs?: CreateTestSeriesFAQsDto[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateTestSeriesDetailsDto)
    details?: CreateTestSeriesDetailsDto[];
}
