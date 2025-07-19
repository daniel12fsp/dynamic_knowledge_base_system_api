import {
  IsString,
  IsNotEmpty,
  IsOptional,
  Length,
  IsPositive,
} from "class-validator";

export class UpdateTopicDTO {
  @IsString({ message: "Name must be a string" })
  @IsNotEmpty({ message: "Name is required" })
  @Length(1, 100, { message: "Name must be between 1 and 100 characters" })
  @IsOptional()
  name: string;

  @IsString({ message: "Content must be a string" })
  @IsNotEmpty({ message: "Content is required" })
  @IsOptional()
  content: string;

  @IsString({ message: "ParentTopicId must be a string" })
  @IsOptional()
  parentTopicId?: string;

  @IsPositive({ message: "Version must be a number" })
  @IsOptional()
  version?: number;
}
