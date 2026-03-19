import { IsNotEmpty } from "class-validator";


export class CreateBatchPhasePointDto {

    @IsNotEmpty()
    description!: string

}