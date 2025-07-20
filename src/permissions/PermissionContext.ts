import { PermissionStrategy } from "./PermissionStrategy";
import { AdminPermissionStrategy } from "./AdminPermissionStrategy";
import { EditorPermissionStrategy } from "./EditorPermissionStrategy";
import { ViewerPermissionStrategy } from "./ViewerPermissionStrategy";

import { Permission } from "./Permissions";
import { User } from "@/models/entities/User";

export class PermissionContext {
  private strategy: PermissionStrategy;

  constructor(user: User) {
    switch (user.role) {
      case "Admin":
        this.strategy = new AdminPermissionStrategy();
        break;
      case "Editor":
        this.strategy = new EditorPermissionStrategy();
        break;
      case "Viewer":
        this.strategy = new ViewerPermissionStrategy();
        break;
      default:
        throw new Error("Invalid user role");
    }
  }

  hasPermission(user: User, permission: Permission): boolean {
    return this.strategy.hasPermission(user, permission);
  }
}
