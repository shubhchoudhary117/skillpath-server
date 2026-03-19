import {
  IsArray,
  IsEnum,
  IsOptional,
  IsString
} from "class-validator";

import {
  QuestionDifficulty,
  QuestionLanguage,
  QuestionSource,
  QuestionStatus,
  QuestionType
} from "../entities/questions-bank.entity";

export class AllQuestionsFilterDto {

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsArray()
  @IsEnum(QuestionType, { each: true })
  type?: QuestionType[];

  @IsOptional()
  @IsArray()
  @IsEnum(QuestionDifficulty, { each: true })
  difficulty?: QuestionDifficulty[];

  @IsOptional()
  @IsArray()
  @IsEnum(QuestionStatus, { each: true })
  status?: QuestionStatus[];

  @IsOptional()
  @IsArray()
  @IsEnum(QuestionSource, { each: true })
  source?: QuestionSource[];

  @IsOptional()
  @IsArray()
  @IsEnum(QuestionLanguage, { each: true })
  language?: QuestionLanguage[];
}