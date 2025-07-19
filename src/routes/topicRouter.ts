import { TopicController } from "@/controllers/topicController";
import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
import { validateDTO } from "@/middleware/validateDto";
import { Router } from "express";

const router = Router();

export const topicRoutes = (topicController: TopicController) => {
  router.post(
    "/",
    validateDTO(CreateTopicDTO),
    topicController.createTopic.bind(topicController),
  );

  return router;
};
