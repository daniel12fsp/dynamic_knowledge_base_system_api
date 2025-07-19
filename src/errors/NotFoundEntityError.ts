export class NotFoundEntityError extends Error {
  constructor(entity: string, id: string) {
    super(`Not found item id ${id} for ${entity}`);
  }
}
