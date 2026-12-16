import prisma from "../lib/prisma";

export async function carregarNomeService(userId: string) {

    // BUSCANDO PELO ID DO USUARIO
    const usuario = await prisma.usuarios.findUnique({
        where: {
            id: userId
        },
        
        select: {
            id: true,
            nome: true
        }
    });

    if (!usuario) {
        throw new Error("USUARIO_NAO_EXISTE");
    };

    return {usuario}
    
};