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

export class CreateBulkQuestionDto {
  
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


  @IsEnum(QuestionLanguage)
  language?: QuestionLanguage;

  @IsEnum({enum:QuestionStatus,default:QuestionStatus.DRAFT})
  status!:QuestionStatus

}

