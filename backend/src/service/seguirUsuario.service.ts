import prisma from "../lib/prisma";

export async function seguirUsuarioService(userId: string, usuarioAlvo: string) {

    if (userId === usuarioAlvo) {
        throw new Error("NAO_PODE_SEGUIR_A_SI_MESMO");
    }

    // BUSCANDO O USUARIO ALVO
    const buscandoUsuarioAlvo = await prisma.usuarios.findUnique({
        where: {
            id: usuarioAlvo
        }
    });

    // VERIFICANDO SE O USUARIO ALVO EXISTE
    if (!buscandoUsuarioAlvo) {
        throw new Error("USUARIO_NAO_EXISTE");
    };

    // BUSCANDO O SEGUIDOR EXISTENTE O USUARIO QUE SEGUIU, E O SEGUIDO QUE É O USUARIO QUE FOI SEGUIDO!
    const seguidorExistente = await prisma.seguidor.findUnique({
        where: {
            seguidorId_seguidoId: {
                seguidorId: userId,
                seguidoId: usuarioAlvo  
            }
        }   
    });

    // SE O USUARIO FOI SEGUIDO ELE PARA DE SEGUIR
    if (seguidorExistente) {
        await prisma.seguidor.delete({
            where: {
                id: seguidorExistente.id
            }
        });

        return {seguiu: false};
    };

    // SE O USUARIO AINDA NAO SEGUIU ELE VAI SER SEGUIDO!
    await prisma.seguidor.create({
        data: {
            seguidorId: userId,
            seguidoId: usuarioAlvo, 
        }
    });

    return {seguiu: true};

};