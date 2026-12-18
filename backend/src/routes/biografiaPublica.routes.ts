import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {bioPublicaController} from "../controller/biografiaPublica.controller";

const router = Router();

router.get("/carregarBioPublic/:id",verificarAuth, bioPublicaController)

export default router;