import { Topic } from "@/models/entities/Topic";
import { v4 as uuidv4 } from "uuid";

export class TopicFactory {
  static createTopic(
    name: string,
    content: string,
    parentTopicId?: string,
  ): Topic {
    return {
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
      parentTopicId: parentTopicId,
      version: 1,
      versions: [
        {
          version: 1,
          name: name,
          content: content,
          createdAt: new Date(),
        },
      ],
    };
  }

  static createNewVersion(topic: Topic, name: string, content: string): Topic {
    const topicVersion = {
      version: topic.versions.length + 1,
      name: name,
      content: content,
      createdAt: new Date(),
    };

    topic.versions.unshift(topicVersion);
    topic.version = topic.versions.length;
    return topic;
  }
}
