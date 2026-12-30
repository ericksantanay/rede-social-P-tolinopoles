import prisma from "../lib/prisma";
import path from "path";
import { unlink } from "fs/promises";

type primeiroDados = {
    userId: string;
    idDaPostagem: string;
};

type segundoDados = {
    texto?: string;
    imagem?: Express.Multer.File | undefined;
};


export async function editarPostagemService({userId, idDaPostagem, texto, imagem}: primeiroDados & segundoDados) {

    const usuario = await prisma.usuarios.findUnique({
        where: {
            id:userId
        }
    });

    if (!usuario) {
        throw new Error("USUARIO_NAO_EXISTE");
    };

    const postagem = await prisma.postagemUser.findUnique({
        where: {
            id: idDaPostagem
        }
    });

    if (!postagem) {
        throw new Error("POSTAGEM_NAO_ENCONTRADA");
    };

     if (postagem.userId !== userId) {
        throw new Error("SEM_PERMISSAO_PARA_EDITAR");
    };

    const postagemAtualizada = await prisma.postagemUser.update({
        where: {
            id: idDaPostagem,
            userId: userId
        },
        data: {
            imagem: imagem?.filename,
            texto: texto
        }
    });

    if (imagem && postagem.imagem) {
        const caminhoImagemAntiga = path.join(
            process.cwd(),
            "uploads",
            postagem.imagem
        );

        try {
            await unlink(caminhoImagemAntiga);
        } catch (error) {
            console.log("Imagem antiga não encontrada na pasta uploads, seguindo...");
        }
    }

    return postagemAtualizada;

}