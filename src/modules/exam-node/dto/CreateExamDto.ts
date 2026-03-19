import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsEnum,
  IsOptional,
  IsBoolean,
  IsInt,
  Min,
  IsUrl,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ExamNodeCategory, ExamNodeType } from '../enums/ExamNodeType.enum';

export class CreateExamNodeDto {
  // Display name
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name!: string;

  // SECTION | LAYER
  @IsEnum(ExamNodeType)
  type!: ExamNodeType;

  // Parent node (null for root)
  @IsOptional()
  @IsString()
  parentId?: string | null;

  // exam | class | course | mode | stream
  @IsOptional()
  @IsString()
  key?: string;

  // BANKING | CAT | SBI_PO | IIT_JEE
  @IsOptional()
  @IsString()
  value?: string;

  @IsOptional()
  @IsBoolean()
  hasChild: boolean = false;

  @IsOptional()
  @IsBoolean()
  isRoot: boolean = false;

  @IsOptional()
  @IsBoolean()
  isOptional: boolean = false;

  @IsOptional()
  @IsBoolean()
  isMultiSelect: boolean = false;

  // GRID | HORIZONTAL | LIST
  @IsOptional()
  @IsString()
  uiType?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  displayOrder: number = 1;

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
  @IsEnum(['ACTIVE', 'ACTIVE'])
  status: 'ACTIVE' | 'ACTIVE' = 'ACTIVE';

  @IsNotEmpty()
  @IsEnum(ExamNodeCategory)
  category!: ExamNodeCategory
}
