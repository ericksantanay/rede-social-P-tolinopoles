import { Request, Response } from "express";
import {carregarBiografiaService} from "../service/carregarMinhaBiografia.service";

export async function bioPublicaController(req: Request, res: Response) {

    const idDoPerfil = req.params.id;

    // Garante que é string e tem o formato válido de ID do MongoDB (24 caracteres hexadecimais)
    if (typeof idDoPerfil !== "string" || !/^[0-9a-fA-F]{24}$/.test(idDoPerfil)) {
        return res.status(400).json({ mensagem: "ID de perfil inválido." });
    };

    try {
    
        const bioDoPerfil = await carregarBiografiaService(idDoPerfil);

        return res.status(200).json(bioDoPerfil);
        
    } catch (error) {

        if (error instanceof Error && error.message === "USUARIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "USUARIO_NAO_EXISTE",
                mensagem: "Usuário não existe"
            });
        }

        if (error instanceof Error && error.message === "BIOGRAFIA_NAO_ENCONTRADA") {
            return res.status(404).json({
                codigo: "BIOGRAFIA_NAO_ENCONTRADA",
                mensagem: "Este usuário ainda não tem uma biografia"
            });
        }


        return res.status(500).json({mensagem: "Erro no servidor"});
    };
};