import { IsString, IsNotEmpty, IsOptional, Length } from "class-validator";

export class CreateTopicDTO {
  @IsString({ message: "Name must be a string" })
  @IsNotEmpty({ message: "Name is required" })
  @Length(1, 100, { message: "Name must be between 1 and 100 characters" })
  name: string;

  @IsString({ message: "Content must be a string" })
  @IsNotEmpty({ message: "Content is required" })
  content: string;

  @IsString({ message: "ParentTopicId must be a string" })
  @IsOptional()
  parentTopicId?: string;
}
