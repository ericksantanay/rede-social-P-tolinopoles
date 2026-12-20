import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";

const router = Router();

router.get("/carregarFotoDePerfil", verificarAuth);

export default router;