import { Request, Response } from "express";
import {listagemDeSeguindoService} from "../service/listaDeSeguindo.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function listagemDeSeguindoController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    if (!userId) {
       return res.status(401).json({ mensagem: "Usuário não autenticado" });
    };

    try {

        const dadosService = await listagemDeSeguindoService(userId);

        return res.status(200).json(dadosService);

    } catch (error) {

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "USUARIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "USUARIO_NAO_EXISTE",
                mensagem: "Usuario não existe"
            });
        };

        if (error instanceof Error && error.message === "NAO_ESTA_SEGUINDO_NINGUEM") {
            return res.status(404).json({
                codigo: "NAO_ESTA_SEGUINDO_NINGUEM",
                mensagem: "Não esta seguindo ninguem"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};