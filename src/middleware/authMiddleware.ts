import { PermissionContext } from "@/permissions/PermissionContext";
import { Permission } from "@/permissions/Permissions";
import { Request, Response, NextFunction } from "express";
import { services } from "..";
import { User } from "@/models/entities/User";

export const authMiddleware = (permissions: Permission[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).send("Unauthorized: No token provided");
    }
    const token = authHeader.split(" ")[1];
    let decodedToken;
    try {
      decodedToken = (await services.authService.verifyToken(token)) as User;
    } catch (error) {
      decodedToken = undefined;
    }

    if (!decodedToken) {
      return res.status(401).send("Unauthorized: Invalid token");
    }

    let user;
    try {
      user = await services.userService.findById(decodedToken.id);
    } catch (error) {
      user = undefined;
    }

    if (!user) {
      return res.status(401).send("Unauthorized: User not found");
    }

    const permissionContext = new PermissionContext(user);

    if (
      permissions.find((permission) =>
        permissionContext.hasPermission(user, permission),
      )
    ) {
      (req as any).user = user;
      next();
    } else {
      res.status(403).send("Forbidden");
    }
  };
};
