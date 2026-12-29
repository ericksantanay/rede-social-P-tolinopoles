import prisma from "../lib/prisma";

type dadosPostagem = {
    userId: string
    idDaPostagem: string
    texto: string,
    imagem: Express.Multer.File | undefined
};


export function editarPostagemService(dados: dadosPostagem) {

}