export type Permission =
  | "user:create"
  | "user:read:all"
  | "user:read:self"
  | "topic:create"
  | "topic:read"
  | "topic:update"
  | "topic:delete";

export const RolePermissions: Record<string, Permission[]> = {
  Admin: [
    "user:create",
    "user:read:all",
    "topic:create",
    "topic:read",
    "topic:update",
    "topic:delete",
  ],
  Editor: ["topic:create", "user:read:self", "topic:read", "topic:update"],
  Viewer: ["topic:read", "user:read:self"],
};
