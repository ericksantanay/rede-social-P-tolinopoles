import prisma from "../lib/prisma";

export async function listagemDeSeguindoService(userId: string) {

    const buscandoSeguindo = await prisma.usuarios.findUnique({
        where: {
            id: userId
        },
        select: {
            seguindo: {
                select: {
                    id: true,
                    seguido: {
                        select: {
                            id: true,
                            nome: true,
                            fotoDePerfil: true
                        }
                    }
                }
            }
        }
    });

    if (!buscandoSeguindo) {
        throw new Error("USUARIO_NAO_EXISTE");
    };

    if (buscandoSeguindo.seguindo.length === 0) {
        throw new Error("NAO_ESTA_SEGUINDO_NINGUEM");
    };

    return buscandoSeguindo;

};