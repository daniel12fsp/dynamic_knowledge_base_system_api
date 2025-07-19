import { Topic } from "@/models/entities/Topic";
import { genericRepository } from "./genericRepository";

export class TopicRepository extends genericRepository<Topic> {
  constructor() {
    super("Topic");
  }
}
