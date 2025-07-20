import { User } from "@/models/entities/User";
import { PermissionStrategy } from "./PermissionStrategy";
import { Permission, RolePermissions } from "./Permissions";

export class ViewerPermissionStrategy implements PermissionStrategy {
  hasPermission(user: User, permission: Permission): boolean {
    return RolePermissions.Viewer.includes(permission);
  }
}
