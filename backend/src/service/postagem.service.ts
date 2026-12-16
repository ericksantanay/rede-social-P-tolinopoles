import prisma from "../lib/prisma";

export async function postagemService(userId: string, texto: string | null, imagem: Express.Multer.File | undefined) {
    
    const usuario = await prisma.usuarios.findUnique({
        where: {
            id: userId
        }
    });

    if (!usuario) {
        throw new Error("USUARIO_NAO_EXISTE");
    };

    const postagemDoUsuario = await prisma.postagemUser.create({
        data: {
            texto: texto,
            imagem: imagem?.filename,
            userId: usuario.id
        }
    });

    return {postagemDoUsuario};

}