import { NotFoundEntityError } from "@/errors/NotFoundEntityError";

const IGNORE_FIELD_FOR_UPDATE = ["id", "createdAt", "updatedAt"] as const;
export type UpdateData<T> = Partial<
  Omit<T, (typeof IGNORE_FIELD_FOR_UPDATE)[number]>
>;
export class genericRepository<
  T extends { id: string; createdAt: Date; updatedAt: Date },
> {
  private database: T[] = [];

  constructor(private entityName: string) {}

  public async insert(item: T): Promise<T> {
    this.database.push(item);
    return item;
  }

  public async find(predicate: (item: T) => boolean): Promise<T | undefined> {
    const item = this.database.find(predicate);
    if (item) {
      return item;
    } else {
      throw new NotFoundEntityError(this.entityName, "");
    }
  }

  public async findById(id: string): Promise<T> {
    try {
      const item = await this.find((item) => item.id === id);
      return item;
    } catch (error) {
      throw new NotFoundEntityError(this.entityName, id);
    }
  }

  public async getAll(): Promise<T[]> {
    return this.database;
  }
  public async update(id: string, newValues: UpdateData<T>): Promise<T> {
    let item: T = await this.findById(id);
    for (const ignoreKey of IGNORE_FIELD_FOR_UPDATE) {
      //@ts-ignore ensure that certain fields are ignored during the update
      if (newValues[ignoreKey]) {
        //@ts-ignore ensure that certain fields are ignored during the update
        delete newValues[ignoreKey];
      }
    }

    Object.assign(item, newValues);
    item.updatedAt = new Date();
    return item;
  }

  public async delete(id: string): Promise<boolean> {
    let item = await this.findById(id);
    let index = this.database.indexOf(item);
    this.database.splice(index, 1);
    return true;
  }
}
