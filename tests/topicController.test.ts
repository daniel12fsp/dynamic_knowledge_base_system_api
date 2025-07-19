import { app } from "@/index";

import request from "supertest";

describe("TopicController", () => {
  it("should valid Topic return 200  ", async () => {
    const payload = {
      name: "Test Topic",
      content: "Content of test topic",
    };
    const res = await request(app).post("/api/topics").send(payload);
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");

    expect(res.body).toMatchObject(payload);
  });

  it("should invalid Topic returns 400", async () => {
    const payload = {
      content: "Content of test topic",
    };
    const res = await request(app).post("/api/topics").send(payload);
    expect(res.statusCode).toEqual(400);
  });
});
