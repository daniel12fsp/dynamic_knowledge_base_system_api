export class ParentTopicNotFoundError extends Error {
  constructor() {
    super(`ParentTopicId don't found in database, make sure that exist`);
  }
}
