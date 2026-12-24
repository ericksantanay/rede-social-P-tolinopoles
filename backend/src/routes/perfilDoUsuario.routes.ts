import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {mostrarMeuPerfilController} from "../controller/perfilDoUsuario.controller";

const router = Router();

router.get("/mostrarMeuPerfil", verificarAuth, mostrarMeuPerfilController);

export default router;