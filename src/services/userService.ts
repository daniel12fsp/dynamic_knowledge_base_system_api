import { CreateUserDTO } from "@/dto/CreateUserDTO";
import { LoginDTO } from "@/dto/LoginDTO";
import { NotAuthorizedError } from "@/errors/NotAuthorizedError";
import { UserEmailAlreadyUsedError } from "@/errors/UserEmailAlreadyUsedError.ts";
import { UserNotExistWrongPasswordError } from "@/errors/UserNotExistWrongPasswordError";
import { UserFactory } from "@/factory/UserFactory";
import { User } from "@/models/entities/User";
import { UserRepository } from "@/repositories/userRepository";
import bcrypt from "bcryptjs";
import { AuthService } from "./authService";

export class UserService {
  lock: Promise<User>;
  constructor(
    private repository: UserRepository,
    private authService: AuthService,
  ) {
    this.lock = this.setup();
  }

  private async setup(): Promise<User> {
    const createUseDto: CreateUserDTO = {
      email: process.env.ADMIN_EMAIL,
      name: "admin",
      password: process.env.ADMIN_PASSWORD,
      role: "Admin",
    };
    const user = await UserFactory.createUser(createUseDto);
    return this.repository.insert(user);
  }

  async create(
    newUserDto: CreateUserDTO,
    userRole: User["role"],
  ): Promise<User> {
    if (userRole !== "Admin") {
      throw new NotAuthorizedError();
    }

    await this.lock;
    let user;
    try {
      user = await this.repository.find(
        (user) => user.email === newUserDto.email,
      );
    } catch (error) {
      user = undefined;
    }

    if (user) {
      throw new UserEmailAlreadyUsedError();
    }
    const newUser = await UserFactory.createUser(newUserDto);
    return this.repository.insert(newUser);
  }

  async login(loginDto: LoginDTO): Promise<string> {
    await this.lock;
    const user = await this.repository.find(
      (user) => user.email === loginDto.email,
    );
    if (!user) {
      throw new UserNotExistWrongPasswordError();
    }

    const hashedPassword = await bcrypt.compare(
      loginDto.password,
      user.hashedPassword,
    );
    if (!hashedPassword) {
      throw new UserNotExistWrongPasswordError();
    }

    return this.authService.createToken(user);
  }

  async getAll() {
    await this.lock;
    const user = await this.repository.getAll();
    return user;
  }

  async findById(id: string) {
    await this.lock;

    const user = await this.repository.findById(id);
    return user;
  }

  async findByEmail(email: string) {
    await this.lock;
    const user = await this.repository.find((u) => u.email === email);
    return user;
  }
}
