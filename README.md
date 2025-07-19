export interface Version {
version: number;
name: string;
content: string;
createdAt: Date;
parentTopicId?: string;
}

export interface Topic {
id: string;
name: string;
content: string;
createdAt: Date;
updatedAt: Date;
versions: Version[];
}

1. Implement CRUD operations for Topics with version control. Each update to a topic should create a new version, keeping the previous versions intact.
   Create a versioning system for topics where each update does not overwrite the existing topic but instead creates a new version.

2. Implement functionality to retrieve a specific version of a topic

3. Implement an API endpoint that, given a topic ID, retrieves the topic and all its subtopics recursively. The response should include a tree structure representing the hierarchy of topics.

4. Implement a custom algorithm to find the shortest path between two topics in the topic hierarchy. This algorithm should not use common graph traversal libraries; it should be written from scratch to assess the candidate's problem-solving skills.
