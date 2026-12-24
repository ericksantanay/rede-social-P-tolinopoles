import prisma from "../lib/prisma";

export async function curtirService(userId: string, postagemId: string) {

    // BUSCANDO A POSTAGEM DO USUARIO
    const postagemDoUsuario = await prisma.postagemUser.findUnique({
        where: {
            id: postagemId
        }
    });

    if (!postagemDoUsuario) {
        throw new Error("POSTAGEM_NAO_EXISTE");
    };

    // BUSCANDO SE O USUARIO CURTIU NA POSTAGE
    const curitidaExistente = await prisma.curtida.findUnique({
        where: {
            userId_postagemId: {
                userId,
                postagemId
            }
        }
    });

    // VERIFICANDO SE O USUARIO CURTIU
    if (curitidaExistente) {
        await prisma.curtida.delete({
            where: {
                id: curitidaExistente.id
            }
        });
        return { curtiu: false };
    };

    // CURTINDO CASO O USUARIO NAO TENHA CURTIDO!
    await prisma.curtida.create({
        data: {
            userId,
            postagemId
        }
    });

    return { curtiu: true };
 
};