import prisma from "../lib/prisma";

export async function carregarPostagemGeralService() {

    // TRAZENDO OS DADOS DA POSTAGEM
    const buscandoPostagens = await prisma.postagemUser.findMany({
        orderBy: {
            criadoEm: "desc"
        },
        select: {
            id: true,
            imagem: true,
            texto: true,
            criadoEm: true,
            usuario: {
                select: {
                    id: true,
                    nome: true,
                    fotoDePerfil: {
                        select: {
                            imagemDePerfil: true
                        }
                    }
                }
            },
            _count: {
                select: {
                    curtidas: true,
                    comentarios: true 
                }
            },
            comentarios: {
                orderBy: {
                    criadoEm: "asc"
                },
                select: {
                    id: true,
                    comentario: true,
                    criadoEm: true,
                    usuario: {
                        select: {
                            id: true,
                            nome: true,
                            fotoDePerfil: {
                                select: {
                                    imagemDePerfil: true
                                }
                            }
                        }
                    }
                }
            }

        }
    });
 
    if (buscandoPostagens.length === 0) {
        throw new Error("NAO_HA_POSTAGEM");
    };

    return buscandoPostagens;
     
};