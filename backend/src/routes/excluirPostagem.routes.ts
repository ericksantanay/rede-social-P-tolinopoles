import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {deletarPostagemController} from "../controller/excluirPostagem.controller";

const router = Router();

router.delete("/deletarPostagem/:id", verificarAuth, deletarPostagemController);

export default router;