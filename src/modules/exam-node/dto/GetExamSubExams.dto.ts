import { IsIn, IsOptional, IsUUID } from "class-validator";

export class GetSubExamsDto {
  @IsUUID()
  examId!: string;

  @IsOptional()
  @IsIn(['ACTIVE', 'All'])
  status?: 'ACTIVE' | 'All' = 'ACTIVE';
}