import { Router } from "express";
import {verificarAuth} from "../middlewares/auth"
import {comentarController} from "../controller/comentarioDaPostagem.controller";

const router = Router();

router.post("/comentar/:id", verificarAuth, comentarController);

export default router;