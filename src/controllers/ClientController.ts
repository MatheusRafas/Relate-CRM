import { Request, Response } from "express";

export class ClientController {
    async createClient(req: Request, res: Response) {
        // Lógica para criar um cliente
        const { name, email, phone, company, status } = req.body;

        return res.status(201).json({
            message: "Cliente criado com sucesso",
            client: {
                name,
                email,
                phone,
                company,
                status
            }
        });
    }

    async listClients(req: Request, res: Response) {
        return res.json([]);
    }
}