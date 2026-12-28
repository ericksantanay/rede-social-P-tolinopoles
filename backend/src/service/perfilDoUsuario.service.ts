import prisma from "../lib/prisma";

// ESSA FUNÇÃO RECEBE IDS, userId 1 É PARAMETRO DA ROTA OUTRO É EXTRAIDO DO JWT
export async function mostrarMeuPerfilService(id: string) {

    // BUSCANDO O PERFIL DO USUARIO
    const buscandoPerfil = await prisma.usuarios.findUnique({
        where: {
            id: id
        },
        select: {
           id: true,
           nome: true,
           biografias: {
            select:{
                id: true,
                biografia: true
            }
           },
           fotoDePerfil: {
            select: {
                id: true,
                imagemDePerfil: true
            }
           },
           _count: {
            select: {
                seguidores: true,
                seguindo: true
            }
           }
           
        }
    });
    
    if(!buscandoPerfil) {
        throw new Error("PERFIL_NAO_ENCONTRADO");
    };

    return buscandoPerfil;

};