import { genericRepository } from "./genericRepository";
import { Resource } from "@/models/entities/Resource";

export class ResourceRepository extends genericRepository<Resource> {
  constructor() {
    super("Resource");
  }
}
