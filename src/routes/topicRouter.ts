import { TopicController } from "@/controllers/topicController";
import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
import { UpdateTopicDTO } from "@/dto/UpdateTopicDTO";
import { validateDTO } from "@/middleware/validateDto";
import { Router } from "express";

const router = Router();

export const topicRoutes = (topicController: TopicController) => {
  router.post(
    "/",
    validateDTO(CreateTopicDTO),
    topicController.createTopic.bind(topicController),
  );

  router.get("/", topicController.getAll.bind(topicController));

  router.get("/:id", topicController.find.bind(topicController));

  router.put(
    "/:id",
    validateDTO(UpdateTopicDTO),
    topicController.update.bind(topicController),
  );

  router.delete("/:id", topicController.delete.bind(topicController));

  router.get(
    "/:id/version/:version",
    topicController.getTopicVersion.bind(topicController),
  );
  return router;
};
