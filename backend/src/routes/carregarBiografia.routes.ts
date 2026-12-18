import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {carregarBiografiaController} from "../controller/carregarBiografia.controller";
// ROTA PRIVADA

const router = Router();

router.get("/carregarBiografia", verificarAuth, carregarBiografiaController);

export default router;