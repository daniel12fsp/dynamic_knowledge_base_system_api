import {
  IsString,
  IsNotEmpty,
  IsUrl,
  IsEnum,
  IsOptional,
  IsUUID,
} from "class-validator";

enum ResourceType {
  VIDEO = "video",
  ARTICLE = "article",
  PDF = "pdf",
}

export class CreateUpdateResourceDTO {
  @IsUUID()
  @IsNotEmpty()
  topicId: string;

  @IsUrl()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(ResourceType)
  @IsNotEmpty()
  type: ResourceType;

  @IsOptional()
  createdAt?: Date;

  @IsOptional()
  updatedAt?: Date;
}
