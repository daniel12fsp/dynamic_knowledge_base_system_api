import express, { Request, Response, Router } from "express";
import { TopicRepository } from "@/repositories/topicRepository";
import { TopicService } from "@/services/topicService";
import { TopicController } from "@/controllers/topicController";
import { topicRoutes } from "@/routes/topicRouter";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();

app.use(express.json());

app.get("/health_check", (req: Request, res: Response) => {
  res.status(200).json({ date: new Date() });
});

const router = Router();

const topicRepository = new TopicRepository();
const topicService = new TopicService(topicRepository);
const topicController = new TopicController(topicService);
router.use("/topics", topicRoutes(topicController));
app.use("/api", router);
app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  app.listen(process.env.PORT || 3000);
}
