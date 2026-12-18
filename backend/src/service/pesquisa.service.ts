import prisma from "../lib/prisma";

export async function pesquisaService(pesquisa: any) {

    // LIMPANDO OS ESPAÇOS
    const pesquisaFormatada = pesquisa.trim();

    // RETORNANDO ARRAY VAZIO PARA NAO FAZER BUSCA NO BANCO DE FORMA DESNECESSARIA
    if (!pesquisaFormatada) {
        return [];
    };

    // SEPARANDO OS TERMOS DA PESQUISA
    const termos = pesquisaFormatada
        .split(/\s+/)
        .filter((termo: string) => termo.length > 0);


    // FAZENDO A BUSCA DINAMICA 
    const buscaDoUsuarioPesquisado = await prisma.usuarios.findMany({
        where: {
            AND: termos.map((termo: string) => ({
                nome: {
                    contains: termo,
                    mode: "insensitive"
                }
            }))
        },
        select: {
            id: true,
            nome: true
        }
    });

    // VERIFICANDO SE ESTA VINDO COM ALGUM RESULTADO DA PESQUISA
    if (buscaDoUsuarioPesquisado.length === 0) {
        throw new Error("USUARIO_NAO_ENCONTRADO");
    };

    return buscaDoUsuarioPesquisado;

};