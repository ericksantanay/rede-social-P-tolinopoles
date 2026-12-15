import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

type ID = {
    id: string
}

interface RequestUserId extends Request {
    userId?: string
}

export function verificarAuth(req: RequestUserId, res: Response, next: NextFunction) {

    const accessTokenMiddleware = req.cookies.access_Token;

    if (!accessTokenMiddleware) {
        return res.status(401).json({mensagem: "Acesso negado, token não fornecido"});
    };

    try {

        //Valida o token. Se falhar, o código pula direto para o bloco catch. 
        const {id} = jwt.verify(accessTokenMiddleware, process.env.JWT_SECRET ?? "") as ID;

        req.userId = id;

        next();
        
    } catch (error) {
        return res.status(401).json({mensagem: "Token inválido ou expirado"});
    };

};