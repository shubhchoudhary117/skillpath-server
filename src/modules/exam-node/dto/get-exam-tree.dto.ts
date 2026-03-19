import { IsEnum, IsOptional } from 'class-validator';
import { ExamTreeMode } from '../enum/exams-tree-query.enum';

export class GetExamTreeDto {
  @IsOptional()
  @IsEnum(ExamTreeMode, {
    message: 'mode must be tree | parent | category',
  })
  mode?: ExamTreeMode;
}
