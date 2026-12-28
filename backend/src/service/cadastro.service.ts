import prisma from "../lib/prisma";
import bcrypt from "bcrypt";

type dadosCadastro = {
    email: string;
    senha: string;
    nome: string;
    anoNascimento: number;
};

export async function cadastroService(dados: dadosCadastro) {

    // BUSCANDO O USUARIO
    const usuario = await prisma.usuarios.findUnique({
        where: {
            email: dados.email
        }
    });

    if (usuario) {
        throw new Error("EMAIL_JA_CADASTRADO");
    };

    if(dados.senha.length < 6) {
        throw new Error("SENHA_MUITO_CURTA")
    }

    const salt = await bcrypt.genSalt(10);

    const senhaCript = await bcrypt.hash(dados.senha, salt);

    // VERIFICANDO IDADE
    
    // DATA
    const data = new Date();

    // ANO ATUAL
    const anoAtual = data.getFullYear();

    const idadeAtual = (anoAtual - dados.anoNascimento);

    if (idadeAtual > 115) {
        throw new Error("ANO_NASCIMENTO_INVALIDO");
    }

    if (idadeAtual < 18) {
        throw new Error("VOCE_PRECISA_TER_18_ANOS_PARA_CONTINUAR");
    };


    if (!usuario) {
        await prisma.usuarios.create({
            data: {
                email: dados.email,
                senha: senhaCript,
                nome: dados.nome,
                anoNascimento: dados.anoNascimento,
                role: "usuario"
            }
        })
    };

    return;
};