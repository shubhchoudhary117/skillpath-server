import { Type } from "class-transformer";
import {
  IsBoolean,
  IsDate,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  Min
} from "class-validator";

export class UpdatedTestDto {

  @IsOptional()
  @IsString()
  title!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  totalQuestions: number = 0;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  totalMarks!: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  durationMinutes!: number;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  startTime!: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  endTime!: Date;

  @IsOptional()
  @IsBoolean()
  isLocked: boolean = false;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  maxAttempts: number = 1;

 @IsOptional()
  @IsUUID()
  testSeriesId!: string;
}