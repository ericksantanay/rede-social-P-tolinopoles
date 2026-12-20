import { Request, Response } from "express";
import {carregarPerfilService} from "../service/carregarFotoDePerfil.service";
interface RequestUserId extends Request {
    userId?: string
}

export async function carregarPerfilController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    if (!userId) {
        return res.status(400).json({mensagem: "Id do usuario invalido"});
    };

    try {
        
        const dadosDaImagem = await carregarPerfilService(userId);

        return res.status(200).json(dadosDaImagem);

    } catch (error) {
      
        return res.status(500).json({mensagem: "Erro no servidor"})
    };

};