import prisma from "../lib/prisma";

export async function biografiaService(userId: string, biografia: string) {

    if (biografia.length > 160) {
        throw new Error("BIOGRAFIA_MUITO_LONGA");
    }

    const bioUsuario = await prisma.biografiaUsuario.upsert({
        where: {
            userId: userId},

        update: {
            biografia: biografia},

        create: {
            biografia: biografia, 
            userId: userId}
    });

    return bioUsuario;

};