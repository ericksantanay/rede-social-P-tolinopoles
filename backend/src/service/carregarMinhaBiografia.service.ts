import prisma from "../lib/prisma";

export async function carregarBiografiaService(idDoUsuario: string) {

    // BUSCANDO O USUARIO
    const usuario = await prisma.usuarios.findUnique({
        where: {
            id: idDoUsuario
        }
    });

    // VERIFICANDO SE O USUARIO EXISTE
    if (!usuario) {
        throw new Error("USUARIO_NAO_EXISTE");
    };

    // BUSCANDO A BIOGRAFIA DO USUARIO
    const buscandoBiografia = await prisma.biografiaUsuario.findUnique({
        where: {
            userId: usuario.id
        },
        select: {
            biografia:true
        }
    });

    // // VERIFICANDO SE O USUARIO TEM ALGUMA BIOGRAFIA
    if (!buscandoBiografia) {
        throw new Error("BIOGRAFIA_NAO_ENCONTRADA");
    };

    return buscandoBiografia;

};