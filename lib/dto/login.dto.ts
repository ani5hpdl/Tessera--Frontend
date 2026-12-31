import { IsEmail, IsNotEmpty,} from "class-validator";
 
// Decorators run bottom-up, so the lowest one is reported first
export class LoginDto {
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;
 
  @IsNotEmpty({ message: "Password is required" })
  password!: string;
}
