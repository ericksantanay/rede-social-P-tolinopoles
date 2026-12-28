import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {seguirUsuarioController} from "../controller/seguirUsuario.controller";

const router = Router();

router.post("/seguirUsuario/:id", verificarAuth, seguirUsuarioController);

export default router;