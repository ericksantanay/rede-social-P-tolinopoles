import { Request, Response } from "express";
import {deletarPostagemService} from "../service/excluirPostagem.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function deletarPostagemController(req: RequestUserId, res: Response) {

    const userId = req.userId;
    const idDaPostagem = req.params.id as string;

    if (!userId) {
        return res.status(400).json({mensagem: "Id do usuario invalido"});
    };

    if (typeof idDaPostagem !== "string" || !/^[0-9a-fA-F]{24}$/.test(idDaPostagem)) {
        return res.status(400).json({mensagem: "Id do anuncio invalido"});
    };

    try {

        await deletarPostagemService(userId, idDaPostagem);

        return res.status(200).json({mensagem: "Postagem deletada com sucesso"});

    } catch (error) {


        // TRATANDO ERROS 
        if (error instanceof Error && error.message === "POSTAGEM_NAO_ENCONTRADA") {
            return res.status(404).json({
                codigo: "POSTAGEM_NAO_ENCONTRADA",
                mensagem:"Postagem não encontrada"
            });
        };

        if (error instanceof Error && error.message === "IMAGEM_NAO_ENCONTRADA") {
            return res.status(404).json({
                codigo: "IMAGEM_NAO_ENCONTRADA",
                mensagem:"Imagem não encontrada"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"})
    };
};