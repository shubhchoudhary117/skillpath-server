import { Type } from "class-transformer";
import { IsArray, IsDefined, IsNotEmpty, IsNumber, IsString, IsUUID, Min, ValidateNested } from "class-validator";
import { CreateOptionDto } from "../../Options/create-options.dto";


export class CreateQuestionDto {


  @IsNotEmpty()
  questionText!: string;


  @IsDefined()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  marks!: number


  @IsNotEmpty()
  @IsUUID()
  testId!: string


  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOptionDto)
  options!: CreateOptionDto[];



}