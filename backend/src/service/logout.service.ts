import prisma from "../lib/prisma";
import jwt from "jsonwebtoken"
import crypto from "crypto";

type DadosToken = {
    id: string;
    jti: string;
    familyId: string;
};

export async function logoutService(refresh: string) {

    const dados = jwt.verify(refresh, process.env.REFRESH_SECRET ?? "") as DadosToken;

    if (!dados.id || !dados.familyId || !dados.jti) {
        throw new Error("TOKEN_INVALIDO");
    };

    const tokenHash = crypto
        .createHash("sha256")
        .update(refresh)
        .digest("hex");

    const sessao = await prisma.refreshTokenSession.findUnique({
        where: {
            jti: dados.jti
        }
    });

    if (!sessao || sessao.userId !== dados.id || sessao.familyId !== dados.familyId || sessao.tokenHash !== tokenHash) {
        throw new Error("TOKEN_INVALIDO");
    };

    if (sessao.revokedAt) {
        throw new Error("TOKEN_INVALIDO");
    };

    if (sessao.expiresAt <= new Date()) {
        throw new Error("TOKEN_EXPIRADO");
    };

    await prisma.refreshTokenSession.update({
        where: {
            jti: dados.jti
        },
        data: {
            revokedAt: new Date()
        }
    });

};