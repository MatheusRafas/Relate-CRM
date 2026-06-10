import { Router } from "express";
import { ClientController } from "../controllers/ClientController";

const clientRoutes = Router();
const clientController = new ClientController();

clientRoutes.post("/", clientController.createClient);
clientRoutes.get("/", clientController.listClients);

    

export { clientRoutes };