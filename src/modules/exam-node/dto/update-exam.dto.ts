import {
  IsString,
  MinLength,
  IsEnum,
  IsOptional,
  IsBoolean,
  IsInt,
  Min,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ExamNodeCategory, ExamNodeType } from '../enums/ExamNodeType.enum';
import { ToBoolean } from '@src/common/transformers/string-to-boolean.transfarmer';

export class UpdateExamNodeDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsEnum(ExamNodeType)
  type?: ExamNodeType;

  @IsOptional()
  @IsString()
  parentId?: string | null;

  @IsOptional()
  @IsString()
  key?: string;

  @IsOptional()
  @IsString()
  value?: string;

  @IsOptional()
  @IsBoolean()
  @ToBoolean()
  hasChild?: boolean;

  @IsOptional()
  @IsBoolean()
  @ToBoolean()
  isRoot?: boolean;

  @IsOptional()
  @IsBoolean()
  @ToBoolean()
  isOptional?: boolean;

  @IsOptional()
  @IsBoolean()
  @ToBoolean()
  isMultiSelect?: boolean;

  @IsOptional()
  @IsString()
  uiType?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  displayOrder?: number;

  @IsOptional()
  icon?: Express.Multer.File;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  meta?: string;

  @IsOptional()
  @IsObject()
  metaData?: Record<string, any>;

  @IsOptional()
  @IsEnum(['ACTIVE', 'INACTIVE'])
  status?: 'ACTIVE' | 'INACTIVE';

  @IsOptional()
  @IsEnum(ExamNodeCategory)
  category?: ExamNodeCategory;
}
