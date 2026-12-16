import { Request, Response } from "express";
import {carregarNomeService} from "../service/carregarNome.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function carregarNomeController(req: RequestUserId, res: Response) {

    const userId = req.userId;
    
    if (!userId) {
        return res.status(401).json({mensagem: "Usuário não autenticado."});
    };

    try {

        const {usuario} = await carregarNomeService(userId);
        
        return res.status(200).json({usuario: usuario.nome});
        
    } catch (error) {

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "USUARIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "USUARIO_NAO_EXISTE",
                mensagem: "Usuario não existe"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };
};