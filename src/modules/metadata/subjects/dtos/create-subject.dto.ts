import { Type } from "class-transformer";
import { IsBoolean, IsNotEmpty, IsString } from "class-validator";


export class CreateSubjectDto {
    @IsNotEmpty()
    @IsString()
    name!: string

    @IsNotEmpty()
    @IsString()
    code!: string

    @IsNotEmpty()
    @IsString()
    examType!: string

    @IsNotEmpty()
    @IsBoolean()
    @Type(() => Boolean)
    status!: boolean


}