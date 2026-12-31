import { Request, Response } from "express";
import {refreshService} from "../service/refreshToken.service";
import { CookieOptions } from "express";

export async function refreshController(req: Request, res: Response) {

    const tokenRefresh = req.cookies.refresh_Token;

    if (!tokenRefresh) {
        return res.status(401).json({mensagem: "Acesso negado, token não fornecido"});
    };

    try {
        
        const token = await refreshService(tokenRefresh);

        const cookieConfigAccessToken: CookieOptions = {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 10 * 60 * 1000
        };

        res.cookie("access_Token", token, cookieConfigAccessToken);
        
        return res.status(200).json({mensagem: "Access Token renovado com sucesso"});

    } catch (error) {

        console.log(error)

        res.clearCookie("access_Token", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        res.clearCookie("refresh_Token", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "TOKEN_INVALIDO") {
            return res.status(401).json({
                codigo: "TOKEN_INVALIDO",
                mensagem: "Token Invalido"
            });
        };

        if (error instanceof Error && error.message === "TOKEN_EXPIRADO") {
            return res.status(401).json({
                codigo: "TOKEN_EXPIRADO",
                mensagem: "Token expirado"
            });
        };

        return res.status(401).json({
            mensagem: "Refresh token inválido ou expirado."
        });
    };

};