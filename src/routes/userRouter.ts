import { UserController } from "@/controllers/userController";
import { authMiddleware } from "@/middleware/authMiddleware";
import { Router } from "express";

const router = Router();

export const userRouter = (userController: UserController) => {
  router.get(
    "/",
    authMiddleware(["user:read:all"]),
    userController.getAll.bind(userController),
  );
  router.get(
    "/:id",
    authMiddleware(["user:read:all", "user:read:self"]),
    userController.getUserById.bind(userController),
  );
  return router;
};
