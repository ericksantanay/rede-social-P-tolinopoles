import { Router } from "express";
import {cadastroController} from "../controller/cadastro.controller";

const router = Router();

router.post("/cadastrarUsuarios", cadastroController);

export default router;
