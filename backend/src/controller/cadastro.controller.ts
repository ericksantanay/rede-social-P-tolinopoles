import { Request, Response } from "express";
import {cadastroService} from "../service/cadastro.service";

export async function cadastroController(req: Request, res: Response) {

    const {nome, email, senha, anoNascimento} = req.body;

    if (!nome || !email || !senha || !anoNascimento) {
        return res.status(404).json({mensagem: "Preencha os dados corretamente"});
    };

    try {
      
        await cadastroService(req.body);

        return res.status(201).json({mensagem: "Conta cadastrada com sucesso"});
        
    } catch (error) {

        // TRATANDO OS ERROS
        if (error instanceof Error && error.message === "EMAIL_JA_CADASTRADO") {
            return res.status(409).json({
                codigo: "EMAIL_JA_CADASTRADO",
                mensagem: "Email já cadastrado"
            });
        };

        if (error instanceof Error && error.message === "VOCE_PRECISA_TER_18_ANOS_PARA_CONTINUAR") {
            return res.status(409).json({
                codigo: "VOCE_PRECISA_TER_18_ANOS_PARA_CONTINUAR",
                mensagem: "Voce precisa ter 18 anos para continuar"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};