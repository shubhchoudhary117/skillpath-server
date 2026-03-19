import { IsNotEmpty, MaxLength } from "class-validator";


export class CreateBatchIncludesDto {
    @IsNotEmpty()
    @MaxLength(50, {
        message: "Description max 2000 characters allowed",
    })
    text!: string;
}