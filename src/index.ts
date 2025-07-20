import "dotenv/config";
import express, { Request, Response, Router } from "express";
import { TopicRepository } from "@/repositories/topicRepository";
import { TopicService } from "@/services/topicService";
import { TopicController } from "@/controllers/topicController";
import { topicRoutes } from "@/routes/topicRouter";
import { errorHandler } from "./middleware/errorHandler";
import { authRouter } from "./routes/authRouter";
import { AuthController } from "./controllers/authController";
import { UserRepository } from "./repositories/userRepository";
import { UserService } from "./services/userService";
import { UserController } from "./controllers/userController";
import { userRouter } from "./routes/userRouter";
import { AuthService } from "./services/authService";

export const app = express();

app.use(express.json());

app.get("/health_check", (req: Request, res: Response) => {
  res.status(200).json({ date: new Date() });
});

const router = Router();

const topicRepository = new TopicRepository();
const topicService = new TopicService(topicRepository);
const topicController = new TopicController(topicService);
const userRepository = new UserRepository();
const authService = new AuthService();
const userService = new UserService(userRepository, authService);
const authController = new AuthController(userService, authService);
const userController = new UserController(userService);

export const services = {
  topicService,
  authService,
  userService,
};

router.use("/topics", topicRoutes(topicController));
router.use("/auth", authRouter(authController));
router.use("/users", userRouter(userController));

app.use("/api", router);
app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  app.listen(process.env.PORT || 3000);
}
