import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {carregarPostagemGeralController} from "../controller/carregarPostagensGeral.controller";

const router = Router();

router.get("/carregarPostagensGerais", verificarAuth, carregarPostagemGeralController);


export default router;