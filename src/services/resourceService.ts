import { CreateUpdateResourceDTO } from "@/dto/CreateResourceDTO";
import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
import { ParentTopicNotFoundError } from "@/errors/ParentTopicNotFoundError";
import { Resource } from "@/models/entities/Resource";
import { Topic } from "@/models/entities/Topic";
import { UpdateData } from "@/repositories/genericRepository";
import { ResourceRepository } from "@/repositories/resourceRepository";
import { TopicRepository } from "@/repositories/topicRepository";
import { v4 as uuidv4 } from "uuid";

export class ResourceService {
  constructor(
    private resourceRepository: ResourceRepository,
    private topicRepository: TopicRepository,
  ) {}

  async create(newResourceDto: CreateUpdateResourceDTO) {
    if (newResourceDto.topicId) {
      await this.topicRepository.findById(newResourceDto.topicId);
    }
    const resource: Resource = {
      id: uuidv4(),
      topicId: newResourceDto.topicId,
      url: newResourceDto.url,
      description: newResourceDto.description,
      type: newResourceDto.type,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return this.resourceRepository.insert(resource);
  }

  async findById(id: string) {
    return this.resourceRepository.findById(id);
  }

  async getAll() {
    return this.resourceRepository.getAll();
  }

  async update(id: string, newValues: UpdateData<Resource>) {
    return this.resourceRepository.update(id, newValues);
  }

  async delete(id: string) {
    return this.resourceRepository.delete(id);
  }
}
