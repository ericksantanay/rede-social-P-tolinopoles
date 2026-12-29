import { Request, Response } from "express";
import {mostrarMeuPerfilService} from "../service/perfilDoUsuario.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function mostrarMeuPerfilController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    if (!userId) {
        return res.status(401).json({ mensagem: "Usuário não autenticado" });
    };

    try {

        const dadosService = await mostrarMeuPerfilService(userId);

        return res.status(200).json(dadosService);
        
    } catch (error) {

        // TRATANDO ERROS
        if (error instanceof Error && error.message === "PERFIL_NAO_ENCONTRADO") {
            return res.status(404).json({
                codigo: "PERFIL_NAO_ENCONTRADO",
                mensagem: "Perfil não encontrado"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};