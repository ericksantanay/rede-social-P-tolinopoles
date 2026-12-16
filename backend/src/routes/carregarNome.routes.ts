import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {carregarNomeController} from "../controller/carregarNome.controller";
// ROTA PRIVADA!

const router = Router();

router.get("/carregarNome", verificarAuth, carregarNomeController);

export default router;