



import {
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUUID,
    IsInt,
    Min,
    IsArray,
    ValidateNested,
    IsBoolean,
    IsNumber,
} from "class-validator";
import {
    QuestionDifficulty,
    QuestionLanguage,
    QuestionSource,
    QuestionStatus,
    QuestionType,
} from "../entities/questions-bank.entity";
import { Type } from "class-transformer";

export class AIGenerateQuestionDto {

    @IsOptional()
    @IsEnum(["YES", "NO"])
    explanation?: string;

    @IsEnum(QuestionType)
    type!: QuestionType;

    @IsUUID()
    subjectId!: string;

    @IsUUID()
    topicId!: string;

    @IsOptional()
    @IsUUID()
    subjectTopicId?: string;

    @IsEnum(QuestionDifficulty)
    difficulty!: QuestionDifficulty;

    @IsInt()
    @Min(1)
    marks!: number;

    @IsOptional()
    @IsInt()
    @Min(0)
    negativeMarks?: number;

    @IsEnum(QuestionLanguage)
    language?: QuestionLanguage;


    @IsEnum({ enum: QuestionStatus, default: QuestionStatus.DRAFT })
    status!: QuestionStatus

    @IsNotEmpty()
    @IsString()
    prompt!: string

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number)
    numberOfQuestions!: number


}



