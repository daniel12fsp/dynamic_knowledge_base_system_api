import { AuthController } from "@/controllers/authController";
import { CreateUserDTO } from "@/dto/CreateUserDTO";
import { LoginDTO } from "@/dto/LoginDTO";
import { authMiddleware } from "@/middleware/authMiddleware";
import { validateDTO } from "@/middleware/validateDto";
import { Router } from "express";

const router = Router();

export const authRouter = (authController: AuthController) => {
  router.post(
    "/register",
    validateDTO(CreateUserDTO),
    authMiddleware(["user:create"]),
    authController.register.bind(authController),
  );
  router.post(
    "/login",
    validateDTO(LoginDTO),
    authController.login.bind(authController),
  );

  return router;
};
