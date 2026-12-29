import { Request, Response } from "express";
import {comentarService} from "../service/comentarioDaPostagem.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function comentarController(req: RequestUserId, res: Response) {

    const userId = req.userId;
    const idDaPostagem = req.params.id;
    const { comentario } = req.body;

    if (typeof idDaPostagem !== "string" || !/^[0-9a-fA-F]{24}$/.test(idDaPostagem)) {
        return res.status(400).json({ mensagem: "ID da postagem inválido" });
    }

    // VERIFICANDO SE O USUARIO ESTA AUTENTICADO
    if (!userId) {
        return res.status(401).json({ mensagem: "Usuário não autenticado" });
    }

    // VERIFICANDO TIPO QUE ESTA VINDO DO BODY
    if (typeof comentario !== "string") {
        return res.status(400).json({ mensagem: "Comentário inválido" });
    }

    // TIRANDO ESPAÇOS
    if (!comentario.trim()) {
        return res.status(400).json({ mensagem: "Preencha os campos corretamente" });
    }

    // COMENTARIOS NAO SER MUITO GRANDE
    if (comentario.length > 500 || comentario.length < 0) {
        return res.status(400).json({ mensagem: "O comentário deve ter no máximo 500 caracteres" });
    }

    try {
      
        const dadosDoService = await comentarService(userId, idDaPostagem, comentario);

        return res.status(201).json(dadosDoService);
        
    } catch (error) {

        // TRATAMENTO DE ERROS 
        if (error instanceof Error && error.message === "POSTAGEM_NAO_ENCONTRADA") {
            return res.status(404).json({
                codigo: "POSTAGEM_NAO_ENCONTRADA",
                mensagem: "Postagem não encontrada"
            });
        };

        if (error instanceof Error && error.message === "USUARIO_NAO_ENCONTRADO") {
            return res.status(404).json({
                codigo: "USUARIO_NAO_ENCONTRADO",
                mensagem: "Usuario não encontrado"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};