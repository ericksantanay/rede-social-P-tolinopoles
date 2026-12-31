import { Router } from "express";
import {logoutController} from "../controller/logout.controller";

const router = Router();

router.post("/Logout", logoutController);

export default router;