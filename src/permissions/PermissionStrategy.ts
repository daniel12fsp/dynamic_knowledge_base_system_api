import { User } from "@/models/entities/User";
import { Permission } from "./Permissions";

export interface PermissionStrategy {
  hasPermission(user: User, permission: Permission): boolean;
}
