import prisma from "../lib/prisma";
import { unlink } from "node:fs/promises";
import path from "node:path";

export async function deletarPostagemService(userId: string, idDaPostagem: string) {

    // BUSCANDO A POSTAGEM
    const postagem = await prisma.postagemUser.findFirst({
        where: {
            id: idDaPostagem,
            userId: userId
        }
    });

    // VERIFICANDO SE A POSTAGEM EXISTE
    if (!postagem) {
        throw new Error("POSTAGEM_NAO_ENCONTRADA");
    };

    // GUARDANDO O NOME DA IMAGEM
    const imagemAntiga = postagem.imagem;

    // DELETANDO A POSTAGEM
    await prisma.postagemUser.delete({
        where: {
            id: idDaPostagem
        }
    });

    // VERIFICANDO SE EXISTE IMAGEM
    if (imagemAntiga) {

        const caminhoImagem = path.join(process.cwd(), "uploads", imagemAntiga);

        try {

            // DELETANDO A IMAGEM
            await unlink(caminhoImagem);

        } catch (erro: any) {

            // VERIFICANDO SE O ARQUIVO NÃO EXISTE
            if (erro.code === "ENOENT") {
                throw new Error("IMAGEM_NAO_ENCONTRADA");
            };

            throw erro;
        };
    };

    return;
};