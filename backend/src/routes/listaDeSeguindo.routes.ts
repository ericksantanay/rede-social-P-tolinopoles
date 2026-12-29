import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";

const router = Router();

router.get("/listagemDeSeguindos", verificarAuth);

export default router;