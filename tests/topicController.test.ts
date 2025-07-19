import { app } from "@/index";
import request from "supertest";

describe("TopicController", () => {
  let createdTopic: any; // Renamed for clarity
  const payload = {
    name: "Test Topic",
    content: "Content of test topic",
  };
  const newValues = {
    name: "updated name",
  };

  it("should create valid topic and return 201", async () => {
    const res = await request(app).post("/api/topics").send(payload);
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    createdTopic = res.body; // Fixed variable name
    expect(res.body).toMatchObject(payload);
  });

  it("should not create invalid topic with and return 400", async () => {
    const invalidPayload = {
      content: "Content of test topic",
    };
    const res = await request(app).post("/api/topics").send(invalidPayload);
    expect(res.status).toEqual(400);
  });

  it("should get all topics", async () => {
    const res = await request(app).get("/api/topics");
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(expect.arrayContaining([createdTopic])); // More flexible array matching
  });

  it("should get specific topic that exists and return 200", async () => {
    const res = await request(app).get(`/api/topics/${createdTopic.id}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(createdTopic);
  });

  it("should return 404 for non-existent topic", async () => {
    const res = await request(app).get("/api/topics/non-existent-topic");
    expect(res.statusCode).toEqual(404);
  });

  it("should update an existing topic and return 200", async () => {
    const res = await request(app)
      .put(`/api/topics/${createdTopic.id}`)
      .send(newValues);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toMatchObject(newValues);
  });

  it("should return 404 when updating non-existent topic", async () => {
    const res = await request(app)
      .put("/api/topics/non-existent-topic")
      .send(newValues);
    expect(res.statusCode).toEqual(404);
  });

  it("should return 200 when existent topic has version", async () => {
    const res = await request(app).get(
      `/api/topics/${createdTopic.id}/version/1`,
    );
    expect(res.statusCode).toEqual(200);
    expect(res.body.version).toBe(1);
  });

  it("should return 404 when existent topic has version", async () => {
    const res = await request(app).get(
      `/api/topics/${createdTopic.id}/version/3`,
    );
    expect(res.statusCode).toEqual(404);
  });

  it("should delete an existing topic and return 200", async () => {
    const res = await request(app).delete(`/api/topics/${createdTopic.id}`);
    expect(res.statusCode).toEqual(200);
  });

  it("should return 404 when deleting non-existent topic", async () => {
    const res = await request(app).delete(`/api/topics/${createdTopic.id}`);
    expect(res.statusCode).toEqual(404);
  });
});
