import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {listagemDeSeguindoController} from "../controller/listaDeSeguindo.controller";

const router = Router();

router.get("/listagemDeSeguindos", verificarAuth, listagemDeSeguindoController);

export default router;