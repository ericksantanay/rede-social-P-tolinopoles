import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {editarPostagemController} from "../controller/editarPostagem.controller";

const router = Router();

router.patch("/editarPostagem/:id", verificarAuth, editarPostagemController);

export default router;