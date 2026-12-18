import { Router } from "express";
import {verificarAuth} from "../middlewares/auth";
import {biografiaController} from "../controller/biografia.controller";
// ROTA PRIVADA

const router = Router();
 
router.post('/biografiaRouter', verificarAuth,  biografiaController);

export default router;