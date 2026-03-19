import { IsDateString, IsNotEmpty, Max, Min } from "class-validator";


export class CreateBatchPhaseDto {

    @IsNotEmpty()
    title!: string;

    @IsNotEmpty()
    @IsDateString()
    startDate!: string;

    @IsNotEmpty()
    @IsDateString()
    endDate!: string;
}