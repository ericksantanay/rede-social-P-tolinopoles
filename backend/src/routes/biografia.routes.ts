import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {biografiaController} from "../controller/biografia.controller";
// ROTA PRIVADA

const router = Router();
 
router.post('/biografia', verificarAuth,  biografiaController);

export default router;