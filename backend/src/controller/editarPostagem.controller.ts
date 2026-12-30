import { Request, Response } from "express";
import {editarPostagemService} from "../service/editarPostagem.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function editarPostagemController(req: RequestUserId, res: Response) {
     
    const userId = req.userId;
    
    const idDaPostagem = req.params.id;
    
    const {texto} = req.body;

    const imagem = req.file;

    if (!userId) {
        return res.status(401).json({mensagem: "Usuario não autorizado"});
    };

    if (typeof idDaPostagem !== "string" || !/^[0-9a-fA-F]{24}$/.test(idDaPostagem)) {
        return res.status(400).json({mensagem: "Id da postagem invalida"});
    };

    if (texto !== undefined && typeof texto !== "string") {
        return res.status(400).json({ mensagem: "Formato de texto inválido" });
    };

     const textoLimpo = texto ? texto.trim() : null;

    if (!textoLimpo && !imagem) {
        return res.status(400).json({mensagem: "A postagem precisa ter pelo menos um texto ou uma imagem."});
    };

    try {

        const resultadoService = await editarPostagemService({
            userId,
            idDaPostagem,
            texto: textoLimpo,
            imagem
        });

        return res.status(200).json(resultadoService);
        
    } catch (error) {

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "USUARIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "USUARIO_NAO_EXISTE",
                mensagem: "Usuario não encontrado"
            });
        };

        if (error instanceof Error && error.message === "POSTAGEM_NAO_ENCONTRADA") {
            return res.status(404).json({
                codigo: "POSTAGEM_NAO_ENCONTRADA",
                mensagem: "Postagem não encontrada"
            });
        };

        if (error instanceof Error && error.message === "SEM_PERMISSAO_PARA_EDITAR") {
            return res.status(403).json({
                codigo: "SEM_PERMISSAO_PARA_EDITAR",
                mensagem: "Sem permissão para editar"
            })
        }

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};