const request = require("supertest");
const app = require("./app");

test("GET /api/health returns status 200", async () => {
    const response = await request(app).get("/api/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
});

test("POST /books without title and author returns 400", async () => {
    const response = await request(app)
        .post("/books")
        .send({ year: 2024 });

    expect(response.statusCode).toBe(400);
});