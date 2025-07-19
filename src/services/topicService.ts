import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
import { ParentTopicNotFoundError } from "@/errors/ParentTopicNotFoundError";
import { Topic } from "@/models/entities/Topic";
import { TopicRepository } from "@/repositories/topicRepository";
import { v4 as uuidv4 } from "uuid";

export class TopicService {
  constructor(private repository: TopicRepository) {}

  async create(newTopicDto: CreateTopicDTO) {
    if (newTopicDto.parentTopicId) {
      try {
        await this.repository.find(newTopicDto.parentTopicId);
      } catch (error) {
        throw new ParentTopicNotFoundError();
      }
    }
    const topic: Topic = {
      id: uuidv4(),
      name: newTopicDto.name,
      content: newTopicDto.content,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
    };
    return this.repository.insert(topic);
  }

  async findById(id: string) {
    return this.repository.find(id);
  }
}
