import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

type ID = {
    id: string
}

interface RequestUserId extends Request {
    userId?: string
}

export function verificarAuth(req: Request, res: Response, next: NextFunction) {

    // const 




};