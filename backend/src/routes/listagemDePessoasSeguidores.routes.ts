import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {listarSeguidoresController} from "../controller/listagemDePessoasSeguidores.controller";

const router = Router();

router.get("/listaDeSeguidores", verificarAuth, listarSeguidoresController);

export default router;