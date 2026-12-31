import { IsNotEmpty, Matches, MinLength, registerDecorator, ValidationArguments } from "class-validator";

// Custom rule: confirmPassword must equal password
function MatchesPassword() {
  return (target: object, propertyName: string) => {
    registerDecorator({
      name: "matchesPassword",
      target: target.constructor,
      propertyName,
      options: { message: "Passwords do not match" },
      validator: {
        validate: (value: unknown, args: ValidationArguments) =>
          value === (args.object as ResetPasswordDto).password,
      },
    });
  };
}

export class ResetPasswordDto {
  @Matches(/^(?=.*[A-Z])(?=.*\d)/, { message: "Add one capital letter and one number" })
  @MinLength(8, { message: "Use at least 8 characters" })
  @IsNotEmpty({ message: "New passphrase is required" })
  password!: string;
 
  @MatchesPassword()
  @IsNotEmpty({ message: "Confirm your passphrase" })
  confirmPassword!: string;
}

