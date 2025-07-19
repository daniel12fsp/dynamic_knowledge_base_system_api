import { CreateTopicDTO } from "@/dto/CreateTopicDTO";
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

    expect(topic).toMatchObject(data);
    expect(topicService.findById(topic.id)).toBeDefined();
  });

  it(" should create topic with parentTopicId", async () => {
    const data: CreateTopicDTO = {
      name: "Test Topic",
      content: "Content of test topic",
      parentTopicId: "non-existent-parent",
    };

    expect(topicService.create(data)).rejects.toThrow(ParentTopicNotFoundError);
  });
});
