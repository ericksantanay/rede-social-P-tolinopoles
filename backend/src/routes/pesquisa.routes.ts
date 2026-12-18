import { Router } from "express";
import { verificarAuth } from "../middlewares/auth";
import {pesquisaController} from "../controller/pesquisa.controller";

const router = Router();

router.get("/pesquisarUsuario", verificarAuth, pesquisaController);

export default router;