import { UserResponseDTO } from "@/dto/UserResponseDTO";
import { NotFoundEntityError } from "@/errors/NotFoundEntityError";
import { UserService } from "@/services/userService";

import { Request, Response } from "express";

export class UserController {
  constructor(private service: UserService) {}

  async getAll(req: Request<any, any, {}>, res: Response<UserResponseDTO[]>) {
    const users = await this.service.getAll();
    const usersDto = users.map(
      (user) =>
        new UserResponseDTO(
          user.id,
          user.name,
          user.email,
          user.role,
          user.createdAt.toISOString(),
          user.updatedAt.toISOString(),
        ),
    );
    res.status(200).send(usersDto);
  }

  async getUserById(
    req: Request<{ id: string }, any, {}>,
    res: Response<UserResponseDTO>,
  ) {
    try {
      const user = await this.service.findById(req.params.id);
      const userDto = new UserResponseDTO(
        user.id,
        user.name,
        user.email,
        user.role,
        user.createdAt.toISOString(),
        user.updatedAt.toISOString(),
      );
      res.status(200).send(userDto);
    } catch (error) {
      if (error instanceof NotFoundEntityError) {
        res.status(404).send();
      } else {
        throw error;
      }
    }
  }
}
