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
    if (comentario.length > 500) {
        return res.status(400).json({ mensagem: "O comentário deve ter no máximo 500 caracteres" });
    }

    try {
      
        await comentarService(userId, idDaPostagem);

        return res.status(200).json();
        
    } catch (error) {
        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};