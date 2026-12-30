import { Router } from "express";
import {refreshController} from "../controller/refreshToken.controller";

const router = Router();

router.post("/refresh", refreshController);

export default router