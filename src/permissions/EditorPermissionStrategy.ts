import { User } from "@/models/entities/User";
import { PermissionStrategy } from "./PermissionStrategy";
import { Permission, RolePermissions } from "./Permissions";

export class EditorPermissionStrategy implements PermissionStrategy {
  hasPermission(user: User, permission: Permission): boolean {
    return RolePermissions.Editor.includes(permission);
  }
}
