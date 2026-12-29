import { error } from "node:console";
import prisma from "../lib/prisma";

export async function comentarService(userId: string, idDaPostagem: string, comentario: string) {

    const buscandoUsuario = await prisma.usuarios.findUnique({
        where: {
            id: userId
        }
    });

    if (!buscandoUsuario) {
        throw new Error("USUARIO_NAO_ENCONTRADO");
    };

    const buscandoPostagem = await prisma.postagemUser.findUnique({
        where: {
            id: idDaPostagem
        }
    });

    if (!buscandoPostagem) {
        throw new Error("POSTAGEM_NAO_ENCONTRADA");
    };

    const criandoComentario = await prisma.comentario.create({
        data: {
            comentario: comentario,
            userId: userId,
            postagemId: idDaPostagem
        },
        include: {
            usuario: {
                select: {
                    id: true,
                    nome: true,
                    fotoDePerfil: {
                        select: {
                            imagemDePerfil: true
                        }
                    }
                }
            }
        }
    });


    return criandoComentario;

};