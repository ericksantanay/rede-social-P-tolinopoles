import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {carregarPerfilController} from "../controller/carregarFotoDePerfil.controller";

const router = Router();

router.get("/carregarFotoDePerfil", verificarAuth, carregarPerfilController);

export default router;