import prisma from "../lib/prisma";
 
export async function carregarMinhaPostagemService(userId: string) {

    const buscandoPostagem = await prisma.postagemUser.findMany({
        where: {
            userId: userId
        },
        select: {
            id: true,
            imagem: true,
            texto: true,
            curtidas: true,
            criadoEm: true
        }
    });

    if (buscandoPostagem.length === 0) {
        throw new Error("SEM_POSTAGENS");
    };

    return buscandoPostagem;

};