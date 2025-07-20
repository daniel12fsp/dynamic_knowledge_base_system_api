import { genericRepository } from "./genericRepository";
import { User } from "@/models/entities/User";

export class UserRepository extends genericRepository<User> {
  constructor() {
    super("User");
  }
}
