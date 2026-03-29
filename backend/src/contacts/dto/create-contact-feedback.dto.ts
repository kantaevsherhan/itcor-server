import { IsNotEmpty, IsString, Length } from "class-validator";

export class CreateContactFeedbackDto {
  @IsString()
  @Length(1, 30)
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @Length(1, 30)
  @IsNotEmpty()
  phoneNumber!: string;

  @IsString()
  @Length(1, 50)
  @IsNotEmpty()
  email!: string;

  @IsString()
  @Length(1)
  @IsNotEmpty()
  message!: string;
}
