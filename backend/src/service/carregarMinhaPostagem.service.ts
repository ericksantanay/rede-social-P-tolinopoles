import prisma from "../lib/prisma";
 
export async function carregarMinhaPostagemService(userId: string) {

    const buscandoPostagem = await prisma.postagemUser.findMany({
        orderBy: {
            criadoEm: "desc"
        },
        where: {
            userId: userId
        },
        select: {
            id: true,
            imagem: true,
            texto: true,
            criadoEm: true,
            _count: {
                select: {
                    curtidas: true
                }
            }
        }
    });

    if (buscandoPostagem.length === 0) {
        throw new Error("SEM_POSTAGENS");
    };

    return buscandoPostagem;

};