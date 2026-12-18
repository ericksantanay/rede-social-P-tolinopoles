import prisma from "../lib/prisma";

export async function carregarBiografiaService(userId: string) {

    // BUSCANDO O USUARIO
    const usuario = await prisma.usuarios.findUnique({
        where: {
            id: userId
        }
    });

    // VERIFICANDO SE O USUARIO EXISTE
    if (!usuario) {
        throw new Error("USUARIO_NAO_EXISTE");
    };

    // BUSCANDO A BIOGRAFIA DO USUARIO
    const buscandoBiografia = await prisma.biografiaUsuario.findMany({
        where: {
            userId: usuario.id
        },
        select: {
            biografia:true
        }
    });

    // VERIFICANDO SE O USUARIO TEM ALGUMA BIOGRAFIA
    if (buscandoBiografia.length === 0) {
        throw new Error("VOCE_AINDA_NAO_TEM_UMA_BIOGRAFIA");
    };

    return buscandoBiografia;

};