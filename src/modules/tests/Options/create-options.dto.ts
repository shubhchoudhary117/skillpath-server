import { Type } from "class-transformer";
import { IsBoolean, IsNotEmpty } from "class-validator";


export class CreateOptionDto{

    @IsNotEmpty()
    text!:string

    @IsNotEmpty()
    @Type(()=>Boolean)
    @IsBoolean()
    isCorrect!:boolean
}