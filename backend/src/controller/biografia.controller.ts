import { Request, Response } from "express";
import {biografiaService} from "../service/biografia.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function biografiaController(req: RequestUserId, res: Response) {

    const userId = req.userId;
    const {biografia} = req.body;

    // VALIDANDO O TIPO
    if (typeof biografia !== "string") {
        return res.status(400).json({mensagem: "Biografia invalida"});
    };

    // VERIFICANDO O USER ID
    if (!userId) {
        return res.status(401).json({ mensagem: "Usuário não autenticado" });
    };

    // PEGANDO A BIOGRAFIA SEM ESPAÇOS
    if (!biografia.trim()) {
        return res.status(400).json({mensagem: "Preencha a biografia corretamente"});
    };

    try {
        
        await biografiaService(userId, biografia);

        res.status(200).json({mensagem: "Biografia feita com sucesso"});
        
    } catch (error) {

        // TRATAMENTO DE ERROS 
        if (error instanceof Error && error.message === "BIOGRAFIA_MUITO_LONGA") {
            return res.status(409).json({
                codigo: "BIOGRAFIA_MUITO_LONGA",
                mensagem: "Biografia muito longa"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};