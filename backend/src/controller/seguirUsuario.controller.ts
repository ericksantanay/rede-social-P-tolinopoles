import { Request, Response } from "express";
import {seguirUsuarioService} from "../service/seguirUsuario.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function seguirUsuarioController(req: RequestUserId, res: Response) {

    const userId = req.userId;
    const usuarioAlvo = req.params.id; 

    if (!userId) {
        return res.status(400).json({mensagem: "Id do usuario invalido"});
    };

    if (typeof usuarioAlvo !== "string" || !/^[0-9a-fA-F]{24}$/.test(usuarioAlvo)) {
        return res.status(400).json({mensagem: "Id do usuario alvo invalido"});
    };

    try {
        
        const dadosService = await seguirUsuarioService(userId, usuarioAlvo);

        return res.status(200).json(dadosService);

    } catch (error) {

        // TRATAMENTO DE ERROS 
        if (error instanceof Error && error.message === "NAO_PODE_SEGUIR_A_SI_MESMO") {
            return res.status(400).json({
                codigo: "NAO_PODE_SEGUIR_A_SI_MESMO",
                mensagem: "Não pode seguir a si mesmo"
            });
        };


        if (error instanceof Error && error.message === "USUARIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "USUARIO_NAO_EXISTE",
                mensagem: "Usuario não existe"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});  
    };

};