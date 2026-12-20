import prisma from "../lib/prisma";
import { unlink } from "fs/promises";
import path from "path";

export async function fotoDePerfilService(
    userId: string,
    fotoDePerfil: Express.Multer.File
) {

    // BUSCANDO A FOTO ANTIGA DO USUARIO
    const fotoAntiga = await prisma.fotoDePerfil.findUnique({
        where: {
            userId: userId
        }
    });

    // CRIANDO CASO NAO TENHA FOTO DE PERFIL E ATUALIZANDO CASO TENHA
    const buscandoFotoDePerfil = await prisma.fotoDePerfil.upsert({
        where: {
            userId: userId
        },
        update: {
            imagemDePerfil: fotoDePerfil.filename
        },
        create: {
            imagemDePerfil: fotoDePerfil.filename,
            userId: userId
        }
    });

    // EXCLUINDO A IMAGEM ANTIGA CASO JA EXISTA
    if (fotoAntiga) {

        const caminhoImagemAntiga = path.join(
            process.cwd(),
            "uploads",
            fotoAntiga.imagemDePerfil
        );

        await unlink(caminhoImagemAntiga);
    }

    return buscandoFotoDePerfil;
}
