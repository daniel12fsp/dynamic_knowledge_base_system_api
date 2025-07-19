import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
import { TopicResponseDTO } from "@/dto/TopicResponseDTO";
import { TopicService } from "@/services/topicService";

import { Request, Response } from "express";

export class TopicController {
  constructor(private service: TopicService) {}

  async createTopic(
    req: Request<any, any, CreateTopicDTO>,
    res: Response<TopicResponseDTO>,
  ) {
    this.service;
    const newTopic = await this.service.create(req.body);
    const output = new TopicResponseDTO(
      newTopic.id,
      newTopic.name,
      newTopic.content,
      newTopic.createdAt.toISOString(),
      newTopic.updatedAt.toISOString(),
      newTopic.version,
      newTopic.parentTopicId,
    );
    res.status(201).send(output);
  }
}
