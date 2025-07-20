import { IsString, IsEmail, IsIn, IsNotEmpty } from "class-validator";

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsIn(["Admin", "Editor", "Viewer"])
  role: "Admin" | "Editor" | "Viewer";
}
