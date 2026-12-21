import prisma from "../lib/prisma";

export async function carregarPostagemGeralService() {

    const buscandoPostagens = await prisma.postagemUser.findMany();
 
    if (buscandoPostagens.length === 0) {
        throw new Error("NAO_HA_POSTAGEM");
    };

    return buscandoPostagens;
     
};