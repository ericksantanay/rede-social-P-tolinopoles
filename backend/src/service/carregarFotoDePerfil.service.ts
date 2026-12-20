import prisma from "../lib/prisma";

export async function carregarPerfilService(dadosDeId: string) {

    // BUSCANDO A IMAGEM DO USUARIO  
    const foto = await prisma.fotoDePerfil.findUnique({
        where: {
            userId: dadosDeId
        },
        select: {
            imagemDePerfil: true
        }
    });

    return foto;

};