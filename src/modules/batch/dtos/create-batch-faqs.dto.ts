import { IsNotEmpty } from "class-validator";


export class CreateBatchFAQsDto {


    @IsNotEmpty()
    question!: string;


    @IsNotEmpty()
    answer!: string
}