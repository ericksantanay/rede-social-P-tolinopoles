import { Request, Response } from "express";
import {loginService} from "../service/login.service";
import { CookieOptions } from "express";

export async function loginController(req: Request, res: Response) {

    // PEGANDO O NOME E A SENHA DO BODY
    const {email, senha} = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // VERIFICANDO O TIPO DOS DADOS QUE ESTA VINDO
    if (typeof email !== "string" || typeof senha !== "string" || !emailRegex.test(email) ) {
        return res.status(400).json({mensagem: "Email ou senha invalidos"});
    };

    // VALIDAÇÕES
    if (!email.trim() || !senha.trim()) {
        return res.status(400).json({mensagem: "O email e a senha são obrigatorios"});
    };
    

    try {

        const {accessToken, refreshToken} = await loginService(req.body);

        // COOKIES OPTIONS
        const cookieConfigAcesstoken: CookieOptions = {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 10 * 60 * 1000
        };

        const cookieConfigRefreshToken: CookieOptions = {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        };

        res.cookie("access_Token", accessToken, cookieConfigAcesstoken);
        res.cookie("refresh_Token", refreshToken, cookieConfigRefreshToken);




        return res.status(200).json({mensagem: "Login efetuado com sucesso"});
        
    } catch (error) {
      
        // TRATAMENTO DOS ERROS
        if (error instanceof Error && error.message === "USUARIO_OU_SENHA_INVALIDOS") {
            return res.status(404).json({
                codigo: "USUARIO_OU_SENHA_INVALIDOS",
                mensagem: "Usuario ou senha invalidos"
            });
        };
        
        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};