import { Request, Response } from "express";
import {carregarBiografiaService} from "../service/carregarMinhaBiografia.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function carregarBiografiaController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    // VERIFICANDO O USER ID
    if (!userId) {
        return res.status(401).json({mensagem: "Usuario nao autenticado"});
    };

    try {
        
        const bioUser = await carregarBiografiaService(userId)

        return res.status(200).json(bioUser);

    } catch (error) {

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "USUARIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "USUARIO_NAO_EXISTE",
                mensagem: "Usuario não existe"
            });
        };

        if (error instanceof Error && error.message === "BIOGRAFIA_NAO_ENCONTRADA") {
            return res.status(404).json({
                codigo: "BIOGRAFIA_NAO_ENCONTRADA",
                mensagem: "Voce ainda nao tem uma biografia"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});  
    };
    
};