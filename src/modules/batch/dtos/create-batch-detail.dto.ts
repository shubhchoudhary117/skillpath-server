import { Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";


export class CreateBatchDetailDto {

    @IsOptional()
    @IsString()
    label!: string;

    @IsNotEmpty()
    @IsString()
    value!: string;

}