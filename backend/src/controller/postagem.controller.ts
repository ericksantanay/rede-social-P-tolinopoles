import { Request, Response } from "express";
import {postagemService} from "../service/postagem.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function postagemController(req: RequestUserId, res: Response) {

    const userId = req.userId;
    const {texto} = req.body; 
    const imagem = req.file;

// VALIDANDO OS TIPOS
    // ==========    

    if (typeof texto !== "string") {
        return res.status(400).json({mensagem: "Formato de texto inválido"});
    };

    // ========== 

    // VERIFICANDO O USER ID SE ELE EXISTE
    if (!userId) {
        return res.status(401).json({mensagem: "Usuario não autenticado"});
    };

    // VERIFICANDO A IMAGEM E O TEXTO SE ELES EXISTEM
    if (!texto.trim() && !imagem) {
        return res.status(400).json({mensagem: "A postagem precisa ter pelo menos um texto ou uma imagem."});
    };

    try {

        await postagemService(userId, texto, imagem);

        return res.status(201).json({mensagem: "Postagem feita com sucesso"});
        
    } catch (error) {
        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};