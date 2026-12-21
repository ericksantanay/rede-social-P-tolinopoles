import { Request, Response } from "express";
import {carregarPostagemGeralService} from "../service/carregarPostagensGeral.service";

export async function carregarPostagemGeralController(req: Request, res: Response) {

    try {
      
        const dadosDasPostagens = await carregarPostagemGeralService();

        res.status(200).json(dadosDasPostagens);
        
    } catch (error) {

        // TRATANDO OS ERROS 
        if (error instanceof Error && error.message === "NAO_HA_POSTAGEM") {
            return res.status(404).json({
                codigo: "NAO_HA_POSTAGEM",
                mensagem: "Não há postagem"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};