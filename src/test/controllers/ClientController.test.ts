import { Request, Response } from "express";
import { ClientController } from "../../controllers/ClientController";

type MockResponse = {
  status: jest.Mock;
  json: jest.Mock;
};

function createMockResponse(): MockResponse {
  const response = {} as MockResponse;

  response.status = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);

  return response;
}

describe("ClientController", () => {
  it("should create a client and return status 201", async () => {
    const controller = new ClientController();
    const request = {
      body: {
        name: "Michael Jackson",
        email: "mj@email.com",
        phone: "999999999",
        company: "ABC Ltd",
        status: "active",
      },
    } as Request;
    const response = createMockResponse() as unknown as Response;

    await controller.createClient(request, response);

    expect(response.status).toHaveBeenCalledWith(201);
    expect(response.json).toHaveBeenCalledWith({
      message: "Cliente criado com sucesso",
      client: {
        name: "Michael Jackson",
        email: "mj@email.com",
        phone: "999999999",
        company: "ABC Ltd",
        status: "active",
      },
    });
  });

  it("should list clients and return an empty array", async () => {
    const controller = new ClientController();
    const request = {} as Request;
    const response = createMockResponse() as unknown as Response;

    await controller.listClients(request, response);

    expect(response.json).toHaveBeenCalledWith([]);
  });

  it("should handle errors in createClient", async () => {
    const controller = new ClientController();
    const request = {
      body: {
        name: "Michael Jackson",
        email: "", // Invalid email
        phone: "999999999",
        company: "ABC Ltd",
        status: "active",
      },
    } as Request;
    const response = createMockResponse() as unknown as Response;

    try {
      await controller.createClient(request, response);
    } catch (error) {   
        expect(response.status).toHaveBeenCalledWith(400);
        expect(response.json).toHaveBeenCalledWith({
          message: "Erro ao criar cliente",
          error: "Email é obrigatório"
        });
    }
  })
});