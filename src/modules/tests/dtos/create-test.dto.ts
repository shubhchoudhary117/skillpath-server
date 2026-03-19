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

export class CreateTestDto {

  @IsNotEmpty()
  @IsString()
  title!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  totalQuestions: number = 0;

  @Type(() => Number)
  @IsInt()
  @IsPositive()
  totalMarks!: number;

  @Type(() => Number)
  @IsInt()
  @IsPositive()
  durationMinutes!: number;

  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  startTime!: Date;

  @IsNotEmpty()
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

  @IsNotEmpty()
  @IsUUID()
  testSeriesId!: string;
}