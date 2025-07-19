import { NotFoundEntityError } from "@/errors/NotFoundEntityError";
import { Topic } from "@/models/entities/Topic";

export class TopicRepository {
  private database: Topic[] = [];

  public async insert(topic: Topic): Promise<Topic> {
    this.database.push(topic);
    return topic;
  }

  public async findById(id: string): Promise<Topic | undefined> {
    const item = this.database.find((item) => item.id === id);
    if (item) {
      return item;
    } else {
      throw new NotFoundEntityError("Topic", id);
    }
  }

  public async getAll(): Promise<Topic[]> {
    return this.database;
  }
  public async update(
    id: string,
    newValues: Partial<Omit<Topic, "id">>,
  ): Promise<Topic> {
    let item = await this.findById(id);

    Object.assign(item, newValues);
    return item;
  }

  public async delete(id: string): Promise<boolean> {
    let item = await this.findById(id);
    let index = this.database.indexOf(item);
    this.database.splice(index, 1);
    return true;
  }
}
