import prisma from "../lib/prisma";

export async function loginService(nome: string, senha: string) {

    const usuario = await prisma.usuariosPatolinopoles.findUnique({
        where: 
    })

}