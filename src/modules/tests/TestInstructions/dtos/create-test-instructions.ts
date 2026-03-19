import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator";

export class CreateTestInstructionsDto {

 

 
  @IsUUID()
  @IsNotEmpty()
  testId!: string;



  @IsString()
  @IsNotEmpty()
  generalInstructionsEn!: string;

  @IsString()
  @IsOptional()
  generalInstructionsHi?: string;

  

  @IsString()
  @IsOptional()
  testInstructionsEn?: string;

  @IsString()
  @IsOptional()
  testInstructionsHi?: string;

  

  @IsString()
  @IsOptional()
  syllabusEn?: string;

  @IsString()
  @IsOptional()
  syllabusHi?: string;

  

  @IsBoolean()
  @IsOptional()
  isActive?: boolean = false;

  

  @IsBoolean()
  @IsOptional()
  isScientificCalculatorEnabled?: boolean = false;

  @IsBoolean()
  @IsOptional()
  enableBasicCalculator?: boolean = false;
}