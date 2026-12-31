import { Request, Response } from "express";
import { CookieOptions } from "express";
import {logoutService} from "../service/logout.service";

export async function logoutController(req: Request, res: Response) {

    const refresh = req.cookies.refresh_Token;

    const cookieConfigAccessToken: CookieOptions = {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
    };

    function limparCookies() {
        res.clearCookie("access_Token", cookieConfigAccessToken);
        res.clearCookie("refresh_Token", cookieConfigAccessToken);
    };

    if (!refresh) {
        limparCookies();
        return res.status(401).json({mensagem: "Acesso negado, token não fornecido"});
    };

    try {

        await logoutService(refresh);

        limparCookies();

        return res.status(200).json({mensagem: "Logout realizado com sucesso"});
        
    } catch (error) {

        limparCookies();

        // TRATAMENTO DE ERROS 
        if (error instanceof Error && error.message === "TOKEN_INVALIDO") {
            return res.status(401).json({
                codigo: "TOKEN_INVALIDO",
                mensagem: "Token invalido"
            });
        };

        if (error instanceof Error && error.message === "TOKEN_EXPIRADO") {
            return res.status(401).json({
                codigo: "TOKEN_EXPIRADO",
                mensagem: "Token expirado"
            });
        };
      
        return res.status(500).json({mensagem: "Erro no servidor"})
    };
}