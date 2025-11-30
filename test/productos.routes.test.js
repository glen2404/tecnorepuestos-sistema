const request = require("supertest");
const app = require("../src/app");

jest.mock("../src/services/productos.service", () => ({
  crear: async (data) => ({ id: 1, ...data })
}));

describe("POST /api/productos", () => {
  test("Debe crear un producto", async () => {
    const nuevo = { nombre: "Cable HDMI", precio: 5.50 };
    const response = await request(app)
      .post("/api/productos")
      .send(nuevo)
      .expect(201);
    expect(response.body.nombre).toBe("Cable HDMI");
  });
});