import { User } from "@/models/entities/User";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";
import { CreateUserDTO } from "@/dto/CreateUserDTO";
export class UserFactory {
  static async createUser(newTopicDto: CreateUserDTO): Promise<User> {
    const hashedPassword = await bcrypt.hash(newTopicDto.password, 10);
    return {
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
      name: newTopicDto.name,
      email: newTopicDto.email,
      hashedPassword,
      role: newTopicDto.role,
    };
  }
}
