import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {carregarMinhaPostagemController} from "../controller/carregarMinhaPostagem.controller";

const router = Router();

router.get("/minhasPostagemCarregar", verificarAuth, carregarMinhaPostagemController);

export default router;