import prisma from "../lib/prisma";

export async function carregarPostagemGeralService() {

    const buscandoPostagens = await prisma.postagemUser.findMany({
        select:{
            id: true,
            imagem: true,
            texto: true,
            userId: true,
            criadoEm: true,
            curtidas: true,
        }
    });
 
    if (buscandoPostagens.length === 0) {
        throw new Error("NAO_HA_POSTAGEM");
    };

    return buscandoPostagens;
     
};