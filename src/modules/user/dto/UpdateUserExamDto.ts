
import { IsUUID, IsNotEmpty } from "class-validator";

export class UpdateUserExamDto {
  @IsUUID()
  @IsNotEmpty()
  examId!: string;
}
