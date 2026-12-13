import { Request, Response } from "express";
import {loginService} from "../service/login.service";

export async function loginController(req: Request, res: Response) {

    // PEGANDO O NOME E A SENHA DO BODY
    const {nome, senha} = req.body;

    // VALIDANDO SE O NOME E A SENHA ESTA VINDO DO REQ.BODY
    if (!nome || !senha) {
        return res.status(401).json({mensagem: "Faça login corretamente"});
    };

    try {

        await loginService(nome, senha);

        return res.status(200).json({mensagem: "Login efetuado com sucesso"});
        
    } catch (error) {
      
        // TRATAMENTO DOS ERROS
      
        
        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};