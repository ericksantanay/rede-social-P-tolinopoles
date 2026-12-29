import { Request, Response } from "express";
import {carregarMinhaPostagemService} from "../service/carregarMinhaPostagem.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function carregarMinhaPostagemController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    if (!userId) {
        return res.status(401).json({ mensagem: "Usuário não autenticado" });
    };

    try {

        const dadosDoService = await carregarMinhaPostagemService(userId);

        res.status(200).json(dadosDoService);
        
    } catch (error) {
        return res.status(500).json({mensagem: "Erro no servidor"});
    };
    
};