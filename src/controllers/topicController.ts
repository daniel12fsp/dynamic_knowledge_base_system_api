import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
import { TopicResponseDTO } from "@/dto/TopicResponseDTO";
import { UpdateTopicDTO } from "@/dto/UpdateTopicDTO";
import { NotFoundEntityError } from "@/errors/NotFoundEntityError";
import { TopicService } from "@/services/topicService";

import { Request, Response } from "express";

export class TopicController {
  constructor(private service: TopicService) {}

  async createTopic(
    req: Request<any, any, CreateTopicDTO>,
    res: Response<TopicResponseDTO>,
  ) {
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

  async getAll(req: Request<any, any, {}>, res: Response<TopicResponseDTO[]>) {
    const topics = await this.service.getAll();
    const output = topics.map(
      (topic) =>
        new TopicResponseDTO(
          topic.id,
          topic.name,
          topic.content,
          topic.createdAt.toISOString(),
          topic.updatedAt.toISOString(),
          topic.version,
          topic.parentTopicId,
        ),
    );

    res.status(200).send(output);
  }

  async find(
    req: Request<{ id: string }, any, {}>,
    res: Response<TopicResponseDTO>,
  ) {
    try {
      const topic = await this.service.findById(req.params.id);
      const output = new TopicResponseDTO(
        topic.id,
        topic.name,
        topic.content,
        topic.createdAt.toISOString(),
        topic.updatedAt.toISOString(),
        topic.version,
        topic.parentTopicId,
      );
      res.status(200).send(output);
    } catch (error) {
      if (error instanceof NotFoundEntityError) {
        res.status(404).send();
      } else {
        throw error;
      }
    }
  }

  async update(
    req: Request<{ id: string }, any, UpdateTopicDTO>,
    res: Response<TopicResponseDTO>,
  ) {
    try {
      const topic = await this.service.update(req.params.id, req.body);
      const output = new TopicResponseDTO(
        topic.id,
        topic.name,
        topic.content,
        topic.createdAt.toISOString(),
        topic.updatedAt.toISOString(),
        topic.version,
        topic.parentTopicId,
      );
      res.status(200).send(output);
    } catch (error) {
      if (error instanceof NotFoundEntityError) {
        res.status(404).send();
      } else {
        throw error;
      }
    }
  }

  async delete(req: Request<{ id: string }, any, {}>, res: Response) {
    try {
      await this.service.delete(req.params.id);
      res.status(200).send();
    } catch (error) {
      if (error instanceof NotFoundEntityError) {
        res.status(404).send();
      } else {
        throw error;
      }
    }
  }
}
