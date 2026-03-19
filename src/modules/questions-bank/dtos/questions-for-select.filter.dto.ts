import { IsArray, IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
import { QuestionDifficulty, QuestionLanguage, QuestionStatus, QuestionType } from "../entities/questions-bank.entity";



export class QuestionsForSelectFilterDto {
    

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


    @IsEnum({ enum: QuestionStatus, default: QuestionStatus.DRAFT })
    status!: QuestionStatus

  
}