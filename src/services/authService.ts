import { AuthTokenInvalidError } from "@/errors/AuthTokenInvalidError";
import { User } from "@/models/entities/User";
import jwt from "jsonwebtoken";

export class AuthService {
  constructor(private jwtSecret: string = process.env.JWT_SECRET) {}

  createToken(user: Pick<User, "id" | "role">) {
    const token = jwt.sign({ id: user.id, role: user.role }, this.jwtSecret, {
      expiresIn: "1h",
    });
    return token;
  }

  verifyToken(token: string) {
    try {
      const decoded = jwt.verify(token, this.jwtSecret) as {
        id: string;
        role: string;
      };
      return decoded;
    } catch (error) {
      throw new AuthTokenInvalidError();
    }
  }
}
