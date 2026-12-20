import { Request, Response } from "express";
import { fotoDePerfilService } from "../service/fotoPerfil.service";

interface RequestUserId extends Request {
    userId?: string;
}

export async function fotoDePerfilController(req: RequestUserId, res: Response) {

    const userId = req.userId;
    const imagemDePerfil = req.file;

    if (!userId) {
        return res.status(400).json({ mensagem: "Id do usuario invalido" });
    }

    if (!imagemDePerfil) {
        return res.status(400).json({ mensagem: "Imagem não permitida" });
    }

    try {

        await fotoDePerfilService(userId, imagemDePerfil);

        return res.status(200).json({ mensagem: "Foto de perfil salva com sucesso" });

    } catch (error) {

        console.error(error);

        return res.status(500).json({ mensagem: "Erro no servidor" });
    }
}
