import { app } from "@/index";

import request from "supertest";

describe("UserController", () => {
  let token: string;
  let id: string;
  beforeEach(async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    });

    token = res.body.token;
  });

  it("should get all users", async () => {
    let res;
    res = await request(app)
      .post("/api/auth/register")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "User 1",
        email: "user1@example.com",
        password: "password123",
        role: "Editor",
      });
    expect(res.statusCode).toEqual(201);
    res = await request(app)
      .post("/api/auth/register")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "User 2",
        email: "user2@example.com",
        password: "password123",
        role: "Viewer",
      });
    expect(res.statusCode).toEqual(201);
    res = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(3);
  });

  it("should not allow register without token", async () => {
    let res;
    res = await request(app).post("/api/auth/register").send({
      name: "User 1",
      email: "user1@example.com",
      password: "password123",
      role: "Editor",
    });
    expect(res.statusCode).toEqual(401);
  });

  it("should get a user by id", async () => {
    const user = await request(app)
      .post("/api/auth/register")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "User 4",
        email: "user4@example.com",
        password: "password123",
        role: "Editor",
      });

    const res = await request(app)
      .get(`/api/users/${user.body.id}`)
      .set("Authorization", `Bearer ${user.body.token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.name).toBe("User 4");
  });

  it("should an Editor don't get all users", async () => {
    const user = await request(app)
      .post("/api/auth/register")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "User 5",
        email: "user5@example.com",
        password: "password123",
        role: "Editor",
      });

    const res = await request(app)
      .get(`/api/users`)
      .set("Authorization", `Bearer ${user.body.token}`);

    expect(res.statusCode).toEqual(403);
  });

  it("should a Viewer don't get all users", async () => {
    const user = await request(app)
      .post("/api/auth/register")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "User 6",
        email: "user6@example.com",
        password: "password123",
        role: "Viewer",
      });

    id = user.body.id;
    const res = await request(app)
      .get(`/api/users`)
      .set("Authorization", `Bearer ${user.body.token}`);

    expect(res.statusCode).toEqual(403);
  });

  it("should a Viewer just can see only user data", async () => {
    const user = await request(app)
      .post("/api/auth/register")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "User 6",
        email: "user6@example.com",
        password: "password123",
        role: "Viewer",
      });

    const res = await request(app)
      .get(`/api/users/${id}`)
      .set("Authorization", `Bearer ${user.body.token}`);
    expect(res.statusCode).toEqual(401);
  });

  it("should return 404 if user not found", async () => {
    const res = await request(app)
      .get("/api/users/nonexistentid")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
  });
});
