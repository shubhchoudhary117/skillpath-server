import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
} from "class-validator";
import { Gender } from "../entities/user.entity";

export class UpdateUserBasicProfileDto {

  @IsNotEmpty()
  @IsString()
  @Length(2, 30)
  name!: string;

  @IsNotEmpty()
  @IsEnum(Gender, { message: "Gender must be MALE or FEMALE" })
  gender!: Gender;

  @IsNotEmpty()
  @Length(10, 10)
  @Matches(/^[0-9]{10}$/, { message: "Mobile must be 10 digits" })
  mobile!: string;

  @IsNotEmpty()
  @IsString()
  @Length(2, 50)
  city!: string;

  @IsNotEmpty()
  @IsString()
  @Length(2, 50)
  state!: string;

  @IsNotEmpty()
  @IsEmail()
  email!: string;
}
