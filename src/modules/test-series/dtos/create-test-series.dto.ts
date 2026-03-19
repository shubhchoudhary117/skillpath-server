import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsUUID, ValidateNested } from "class-validator";

export class CreateTestSeriesIncludeDto {
    @IsNotEmpty()
    title!: string;
}

export class CreateTestSeriesFAQsDto {
    @IsNotEmpty()
    question!: string;

    @IsNotEmpty()
    answer!: string;
}

 export class CreateTestSeriesDetailsDto {
    @IsNotEmpty()
    label!: string

    @IsNotEmpty()
    value!: string
}

export class CreateTestSeriesFullDto {
    @IsNotEmpty()
    title!: string;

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
    @Type(() => Number)
    @IsNumber()
    validityDays!: number;

    @IsNotEmpty()
    @IsUUID()
    examId!: string;

    @IsOptional()
    @IsBoolean()
    status?: boolean;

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
