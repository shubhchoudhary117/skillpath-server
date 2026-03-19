import { IsNotEmpty, IsString, Length, Matches } from "class-validator";


export class LoginMobileDto{

    @IsNotEmpty()
    @IsString()
    mobile!:string
}


export class VerifyOtpDto {
  @IsNotEmpty({ message: "Mobile number is required" })
  @IsString()
  @Length(10, 10)
  mobile!: string;

  @IsNotEmpty({ message: "OTP is required" })
  @IsString()
  @Length(4, 6, { message: "OTP must be 4-6 digits" })
  @Matches(/^\d+$/, { message: "OTP must be numeric" })
  otp!: string;
}
