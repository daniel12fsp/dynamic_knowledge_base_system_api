import { CreateUserDTO } from "@/dto/CreateUserDTO";
import { ErrorMessageDTO } from "@/dto/ErrorMessageDTO";
import { LoginDTO } from "@/dto/LoginDTO";
import { LoginResponseDTO } from "@/dto/LoginResponseDTO";
import { UserResponseDTO } from "@/dto/UserResponseDTO";
import { UserEmailAlreadyUsedError } from "@/errors/UserEmailAlreadyUsedError.ts";
import { AuthService } from "@/services/authService";
import { UserService } from "@/services/userService";

import { Request, Response } from "express";

export class AuthController {
  constructor(
    private userService: UserService,
    private authService: AuthService,
  ) {}

  async register(
    req: Request<any, any, CreateUserDTO>,
    res: Response<UserResponseDTO>,
  ) {
    try {
      //@ts-ignore
      const user = await this.userService.create(req.body, req.user.role);
      const token = await this.authService.createToken(user);
      const userDto = new UserResponseDTO(
        user.id,
        user.name,
        user.email,
        user.role,
        user.createdAt.toISOString(),
        user.updatedAt.toISOString(),
        token,
      );
      res.status(201).send(userDto);
    } catch (error) {
      if (error instanceof UserEmailAlreadyUsedError) {
        res.status(400).send();
      } else {
        throw error;
      }
    }
  }

  async login(
    req: Request<any, any, LoginDTO>,
    res: Response<LoginResponseDTO | ErrorMessageDTO>,
  ) {
    try {
      const token = await this.userService.login(req.body);
      const tokenDto = new LoginResponseDTO(token);
      res.status(200).send(tokenDto);
    } catch (error) {
      res.status(403).send({ message: "verify user name and/or password" });
    }
  }
}
