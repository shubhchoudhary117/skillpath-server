import { IsUUID } from "class-validator";

export class CreateUserTestSeriesDto {
  @IsUUID()
  userId!: string;

  @IsUUID()
  testSeriesId!: string;

}
