import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsString, IsUUID } from "class-validator";


export class AddTestQuestionsDto {

    @IsNotEmpty()
    @IsNumber()
    marks!: number

    @IsNotEmpty()
    @IsNumber()
    negativeMarks!: number

    @IsNotEmpty()
    @IsNumber()
    order!: number


    @IsArray()
    @IsUUID("4", { each: true })
    questions!: string[];


    @IsNotEmpty()
    @IsBoolean()
    isActive!: boolean

    @IsNotEmpty()
    @IsUUID()
    testId!: string

}