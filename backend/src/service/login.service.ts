import prisma from "../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

type dadosLoginService = {
    email: string;
    senha: string
};

export async function loginService(dados: dadosLoginService) {

    // BUSCANDO O USUARIO
    const usuario = await prisma.usuarios.findFirst({
        where: {
            email: dados.email
        }
    });

    // VERIFICANDO SE O USUARIO EXISTE
    if (!usuario) {
        throw new Error("USUARIO_OU_SENHA_INVALIDOS");
    };

    // COMPARANDO A SENHA
    const senhaComparada = await bcrypt.compare(dados.senha, usuario.senha);

    if (!senhaComparada) {
        throw new Error("USUARIO_OU_SENHA_INVALIDOS");
    };

    const familuId = crypto.randomUUID();
    const jti = crypto.randomUUID();

    const accessToken = jwt.sign({id: usuario.id}, process.env.JWT_SECRET ?? "", {expiresIn: "10m"});

    const refreshToken = jwt.sign({id: usuario.id, jti: jti, familuId: familuId}, process.env.REFRESH_SECRET ?? "", {expiresIn: "7d"});

    const hashToken = crypto.createHash("sha256").update(refreshToken).digest("hex");

    await prisma.refreshTokenSession.create({
        data: {
            userId: usuario.id,
            familyId: familuId,
            jti: jti,
            tokenHash: hashToken,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
    });

    return {accessToken: accessToken, refreshToken: refreshToken};
};