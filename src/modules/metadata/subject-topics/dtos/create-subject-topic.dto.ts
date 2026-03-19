import { IsNotEmpty } from "class-validator";


export class CreateSubjectTopicDto {

    @IsNotEmpty()
    subjectId!: string

    @IsNotEmpty()
    topicId!: string
}