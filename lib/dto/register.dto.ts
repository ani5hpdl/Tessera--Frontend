import { Equals, IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";

// Decorators run bottom-up, so the lowest one is reported first

export class RegisterDto {
  @IsNotEmpty({ message: "First name is required" })
  firstName!: string;

  @IsNotEmpty({ message: "Surname is required" })
  surname!: string;

  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @Matches(/^\+?\d{7,15}$/, { message: "Enter 7 to 15 digits, with an optional + at the start" })
  @IsNotEmpty({ message: "Phone number is required" })
  phone!: string;

  @Matches(/^(?=.*[A-Z])(?=.*\d)/, { message: "Add one capital letter and one number" })
  @MinLength(8, { message: "Use at least 8 characters" })
  @IsNotEmpty({ message: "Passphrase is required" })
  password!: string;

  @Equals(true, { message: "You must accept the terms to continue" })
  acceptTerms!: boolean;
}
