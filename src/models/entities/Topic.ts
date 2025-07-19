import { TopicVersion } from "./TopicVersion";

export interface Topic {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  versions: TopicVersion[];
  version: number;
  parentTopicId?: string;
}
