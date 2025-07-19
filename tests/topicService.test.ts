import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
import { NotFoundEntityError } from "@/errors/NotFoundEntityError";
import { ParentTopicNotFoundError } from "@/errors/ParentTopicNotFoundError";
import { TopicRepository } from "@/repositories/topicRepository";
import { TopicService } from "@/services/topicService";

describe("TopicService", () => {
  let topicService: TopicService;
  let topicRepository: TopicRepository;

  beforeEach(() => {
    topicRepository = new TopicRepository();
    topicService = new TopicService(topicRepository);
  });

  it(" should create topic without parentTopicId", async () => {
    const data: CreateTopicDTO = {
      name: "Test Topic",
      content: "Content of test topic",
    };

    const topic = await topicService.create(data);

    expect(topic.versions[0]).toMatchObject(data);
    expect(await topicService.findById(topic.id)).toBeDefined();
  });

  it(" should create topic with parentTopicId", async () => {
    const data: CreateTopicDTO = {
      name: "Test Topic",
      content: "Content of test topic",
      parentTopicId: "non-existent-parent",
    };

    expect(topicService.create(data)).rejects.toThrow(ParentTopicNotFoundError);
  });

  it(" should create, update, list, delete, list topics", async () => {
    const data: CreateTopicDTO = {
      name: "Test Topic",
      content: "Content of test topic",
    };

    const topic = await topicService.create(data);

    const updateValues = { content: "updated content" };
    const updatedTopic = await topicService.update(topic.id, updateValues);

    expect(updatedTopic.versions[0].content).toBe(updateValues.content);

    expect(await topicService.getAll()).toEqual([updatedTopic]);
    await topicService.delete(topic.id);
    expect(await topicService.getAll()).toEqual([]);
    expect(topicService.delete(topic.id)).rejects.toThrow(NotFoundEntityError);
  });

  it("should where each update does not overwrite the existing topic but instead creates a new version", async () => {
    const data: CreateTopicDTO = {
      name: "Test Topic",
      content: "Content of test  0",
    };

    const topic = await topicService.create(data);
    expect(topic.version).toBe(1);
    const updateValues = { content: "updated content 1" };
    const updatedTopic = await topicService.update(topic.id, updateValues);
    expect(updatedTopic.versions[0].content).toBe(updateValues.content);
    expect(updatedTopic.version).toBe(2);
  });
});
