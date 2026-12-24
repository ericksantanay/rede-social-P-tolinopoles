import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {curtirController} from "../controller/curtirPostagens.controller";

const router = Router();

router.post("/curtir/:id", verificarAuth, curtirController);

export default router;