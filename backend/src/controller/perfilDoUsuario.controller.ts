import { Request, Response } from "express";
import {mostrarMeuPerfilService} from "../service/perfilDoUsuario.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function mostrarMeuPerfilController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    if (!userId) {
        return res.status(400).json({mensagem: "Id do usuario invalido"});
    };

    try {

        const dadosService = await mostrarMeuPerfilService(userId);

        return res.status(200).json();
        
    } catch (error) {
        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};