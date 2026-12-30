import { Request, Response } from "express";
import {curtirService} from "../service/curtirPostagens.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function curtirController(req: RequestUserId, res: Response) {

    const userId = req.userId;
    const postagemId = req.params.id;

    if (!userId) {
        return res.status(401).json({ mensagem: "Usuário não autenticado" });
    };

    if (typeof postagemId !== "string" || !/^[0-9a-fA-F]{24}$/.test(postagemId)) {
        return res.status(400).json({mensagem: "ID da postagem inválido." });
    };

    try {
      
        const dadosService = await curtirService(userId, postagemId);

        return res.status(200).json(dadosService);
        
    } catch (error) {

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "POSTAGEM_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "POSTAGEM_NAO_EXISTE",
                mensagem: "Postagem não encontrada"
            });
        };


        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};