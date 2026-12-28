import prisma from "../lib/prisma";

export async function listarSeguidoresService(userId: string) {

    const buscandoSeguidores = await prisma.usuarios.findUnique({
        where: {
            id: userId
        },
        select: {
            seguidores: {
                select: {
                    id: true,
                    seguidor: {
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

     // 2. Verifica se o usuário existe no banco
    if (!buscandoSeguidores) {
        throw new Error("USUARIO_NAO_EXISTE");
    }

    // 3. Verifica se o array de seguidores está vazio
    if (buscandoSeguidores.seguidores.length === 0) {
        throw new Error("NENHUM_SEGUIDOR_ENCONTRADO");
    }

    return buscandoSeguidores;

};


//           seguindo: {
//             select: {
//                 id: true,
//                 seguido: {
//                     select: {
//                         id: true,
//                         nome: true,
//                         fotoDePerfil: true
//                     }
//                 },
//             }
//            },
//            seguidores: {
//             select: {
//                 id: true,
//                 seguidor: {
//                     select: {
//                         id: true,
//                         nome: true,
//                         fotoDePerfil: true
//                     }
//                 }
//             }
//            }