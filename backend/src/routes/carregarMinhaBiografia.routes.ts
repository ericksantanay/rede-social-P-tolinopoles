import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {carregarBiografiaController} from "../controller/carregarMinhaBiografia.controller";
// ROTA PRIVADA

const router = Router();

router.get("/carregarMinhaBiografia", verificarAuth, carregarBiografiaController);

export default router;