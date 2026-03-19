import { Type } from "class-transformer";
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";


export class CreateBatchFeaturesDto {

    @IsNotEmpty()
    @IsString()
    title!: string;

    @IsOptional()
    @IsString()
    description!: string;

    @IsOptional()
    @IsString()
    icon!: string;

    @IsOptional()
    @IsBoolean()
    isActive!: boolean;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    order!: number;




}