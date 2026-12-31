import { Request, Response } from "express";
import {cadastroService} from "../service/cadastro.service";

export async function cadastroController(req: Request, res: Response) {

    const {nome, email, senha, anoNascimento} = req.body;

    // VALIDANDO OS TIPOS
    // ==========
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (typeof email !== "string" || typeof senha !== "string" || !emailRegex.test(email.trim())) {
        return res.status(400).json({mensagem: "Email ou senha invalidos"});
    };

    if (typeof nome !== "string") {
        return res.status(400).json({mensagem: "Nome invalido"});
    };

    if (typeof anoNascimento !== "number") {
        return res.status(400).json({mensagem: "Ano de nascimento invalido"})
    };
     // ==========

    // VALIDANDO O QUE ESTA VINDO DO REQ.BODY
    if (!nome.trim() || !email.trim() || !senha.trim() || !anoNascimento) {
        return res.status(400).json({mensagem: "Preencha os dados corretamente"});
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

        if(error instanceof Error && error.message === "SENHA_MUITO_CURTA") {
            return res.status(400).json({
                codigo: "SENHA_MUITO_CURTA",
                mensagem: "A senha deve ter no mínimo 6 caracteres."
            });
        };

        if(error instanceof Error && error.message === "ANO_NASCIMENTO_INVALIDO") {
            return res.status(400).json({
                codigo: "ANO_NASCIMENTO_INVALIDO",
                mensagem: "Ano de nascimento invalido"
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