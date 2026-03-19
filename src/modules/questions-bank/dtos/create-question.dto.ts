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
} from "class-validator";
import {
  QuestionDifficulty,
  QuestionLanguage,
  QuestionSource,
  QuestionStatus,
  QuestionType,
} from "../entities/questions-bank.entity";
import { Type } from "class-transformer";

export class CreateQuestionDto {
  @IsNotEmpty()
  @IsString()
  questionText!: string;

  @IsOptional()
  @IsString()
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

  @IsOptional()
  @IsEnum(QuestionSource)
  source!: QuestionSource;

  @IsEnum({enum:QuestionStatus,default:QuestionStatus.DRAFT})
  status!:QuestionStatus

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOptionDto)
  options!: CreateOptionDto[];
}




export class CreateOptionDto {

  @IsNotEmpty()
  text!: string

  @IsNotEmpty()
  @Type(() => Boolean)
  @IsBoolean()
  isCorrect!: boolean
}