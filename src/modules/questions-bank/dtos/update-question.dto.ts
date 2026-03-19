import {
    IsEnum,
    IsInt,
    IsOptional,
    IsString,
    IsUUID,
} from "class-validator";
import { QuestionSource } from "../entities/questions-bank.entity";

export class UpdateQuestionDto {
    @IsOptional()
    @IsString()
    questionText?: string;

    @IsOptional()
    @IsString()
    explanation?: string;

    @IsOptional()
    @IsEnum(["MCQ", "MSQ", "NUMERIC", "TRUE_FALSE"])
    type?: "MCQ" | "MSQ" | "NUMERIC" | "TRUE_FALSE";

    @IsOptional()
    @IsUUID()
    subjectId?: string;

    @IsOptional()
    @IsUUID()
    topicId?: string;

    @IsOptional()
    @IsUUID()
    subTopicId?: string;

    @IsOptional()
    @IsEnum(["EASY", "MEDIUM", "HARD"])
    difficulty?: "EASY" | "MEDIUM" | "HARD";

    @IsOptional()
    @IsInt()
    defaultMarks?: number;

    @IsOptional()
    @IsInt()
    negativeMarks?: number;

    @IsOptional()
    @IsEnum(["EN", "HI"])
    language?: "EN" | "HI";

    @IsOptional()
    @IsEnum(QuestionSource)
    source!: QuestionSource;
}