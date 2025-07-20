import { CreateUserDTO } from "@/dto/CreateUserDTO";
import { LoginDTO } from "@/dto/LoginDTO";
import { NotAuthorizedError } from "@/errors/NotAuthorizedError";
import { UserEmailAlreadyUsedError } from "@/errors/UserEmailAlreadyUsedError.ts";
import { UserRepository } from "@/repositories/userRepository";
import { AuthService } from "@/services/authService";
import { UserService } from "@/services/userService";

describe("UserService", () => {
  let userService: UserService;
  let userRepository: UserRepository;
  let authService: AuthService;
  beforeEach(() => {
    userRepository = new UserRepository();
    authService = new AuthService();
    userService = new UserService(userRepository, authService);
  });

  describe("Admin role", () => {
    it("should have one default admin", async () => {
      const payload: LoginDTO = {
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
      };
      const token = await userService.login(payload);
      expect(authService.verifyToken(token)).toBeDefined();
    });

    it(" should not allow a user with same email", async () => {
      const email = "admin2@admin.com";
      const userData: CreateUserDTO = {
        email,
        password: "password",
        role: "Admin",
        name: "Admin",
      };
      let user;
      user = await userService.create(userData, "Admin");
      expect(user.email).toBe(email);

      expect(userService.create(userData, "Admin")).rejects.toThrow(
        UserEmailAlreadyUsedError,
      );
    });

    it(" should admin to be able to create users", async () => {
      let user;
      user = await userService.create(
        {
          email: "admin2@admin.com",
          password: "password",
          role: "Admin",
          name: "Admin",
        },
        "Admin",
      );
      expect(user.email).toBe("admin2@admin.com");

      user = await userService.create(
        {
          email: "admin3@admin.com",
          password: "password",
          role: "Editor",
          name: "Admin",
        },
        "Admin",
      );
      expect(user.email).toBe("admin3@admin.com");

      user = await userService.create(
        {
          email: "admin4@admin.com",
          password: "password",
          role: "Admin",
          name: "asdasd",
        },
        "Admin",
      );
      expect(user.email).toBe("admin4@admin.com");
    });
  });

  it(" should editor not to be able to create user", async () => {
    expect(
      userService.create(
        {
          email: "admin2@admin.com",
          password: "password",
          role: "Admin",
          name: "Admin",
        },
        "Editor",
      ),
    ).rejects.toThrow(NotAuthorizedError);
  });

  it(" should viewer not to be able to create user", async () => {
    expect(
      userService.create(
        {
          email: "admin2@admin.com",
          password: "password",
          role: "Admin",
          name: "Admin",
        },
        "Viewer",
      ),
    ).rejects.toThrow(NotAuthorizedError);
  });
});
