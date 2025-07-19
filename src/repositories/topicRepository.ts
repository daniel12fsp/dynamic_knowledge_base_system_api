import { Topic } from "@/models/entities/Topic";

export class TopicRepository {
  private database: Topic[] = [];

  public async insert(topic: Topic): Promise<Topic> {
    this.database.push(topic);
    return topic;
  }

  public async find(id: string): Promise<Topic | undefined> {
    const item = this.database.find((item) => item.id === id);
    if (item) {
      return item;
    } else {
      throw new Error("Not found");
    }
  }
}
