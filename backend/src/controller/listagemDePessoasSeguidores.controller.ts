import { Request, Response } from "express";
import {listarSeguidoresService} from "../service/listagemDePessoasSeguidores.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function listarSeguidoresController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    if (!userId) {
        return res.status(401).json({ mensagem: "Usuário não autenticado" });
    };

    try {

        const dadosService = await listarSeguidoresService(userId);

        return res.status(200).json(dadosService);
        
    } catch (error) {

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "USUARIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "USUARIO_NAO_EXISTE",
                mensagem: "Usuario não existe"
            });
        };

        if (error instanceof Error && error.message === "NENHUM_SEGUIDOR_ENCONTRADO") {
            return res.status(404).json({
                codigo: "NENHUM_SEGUIDOR_ENCONTRADO",
                mensagem: "Nem um seguidor encontrado"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};