import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
import { UpdateTopicDTO } from "@/dto/UpdateTopicDTO";
import { ParentTopicNotFoundError } from "@/errors/ParentTopicNotFoundError";
import { TopicFactory } from "@/factory/TopicFactory";
import { TopicRepository } from "@/repositories/topicRepository";
export class TopicService {
  constructor(private repository: TopicRepository) {}

  async create(newTopicDto: CreateTopicDTO) {
    if (newTopicDto.parentTopicId) {
      try {
        await this.repository.findById(newTopicDto.parentTopicId);
      } catch (error) {
        throw new ParentTopicNotFoundError();
      }
    }

    const newTopic = TopicFactory.createTopic(
      newTopicDto.name,
      newTopicDto.content,
      newTopicDto.parentTopicId,
    );
    return this.repository.insert(newTopic);
  }

  async findById(id: string) {
    return this.repository.findById(id);
  }

  async getAll() {
    return this.repository.getAll();
  }

  async update(id: string, newValues: Partial<UpdateTopicDTO>) {
    const topic = await this.repository.update(id, newValues);

    const topicWithNewVersion = TopicFactory.createNewVersion(
      topic,
      newValues.name,
      newValues.content,
    );

    return topicWithNewVersion;
  }

  async delete(id: string) {
    // TODO delete resources likend to topic
    return this.repository.delete(id);
  }

  async getTopicVersion(id: string, version: number) {
    const topic = await this.repository.findById(id);
    const latestVersion = topic.versions.find((v) => v.version === version);

    return { topic, latestVersion };
  }
}
