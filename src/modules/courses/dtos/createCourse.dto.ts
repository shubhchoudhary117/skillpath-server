import { IsEnum, IsNotEmpty, IsNumber, IsUUID, Min, Max, IsOptional, IsString, MaxLength } from "class-validator";
import { Type } from "class-transformer";
import { Language } from "@src/modules/user/entities/user.entity";

export class CreateCourseDto {

    @IsNotEmpty()
    title!: string;

    @IsNotEmpty()
    @IsUUID()
    examId!: string;

    @IsOptional()
    @IsString()
    @MaxLength(2000, {
        message: "Description max 2000 characters allowed",
    })
    description!:string

    @IsOptional()
    @IsString()
    mode!:string

    @IsNotEmpty()
    @Type(() => Number)
    @IsNumber()
    @Min(2020)
    @Max(2035)
    targetYear!: number;

    @IsNotEmpty()
    @IsEnum(Language)
    language!: Language;

    
}
