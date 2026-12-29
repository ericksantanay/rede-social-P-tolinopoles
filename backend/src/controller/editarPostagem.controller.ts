import { Request, Response } from "express";

interface RequestUserId extends Request {
    userId?: string
}

export function editarPostagemController(req: RequestUserId, res: Response) {
     
    const userId = req.userId;
    
    const idDaPostagem = req.params.id;
    
    const {texto} = req.body;

    const imagem = req.file;

    if (typeof texto !== "string") {
        return res.status(400).json({mensagem: "Formato de texto inválido"});
    };

    if (!userId) {
        return res.status(401).json({mensagem: "Usuario não autorizado"});
    };

    if (typeof idDaPostagem !== "string" || !/^[0-9a-fA-F]{24}$/.test(idDaPostagem)) {
        return res.status(400).json({mensagem: "Id da postagem invalida"});
    };

    if (!texto && !imagem) {
        return res.status(400).json({mensagem: "A postagem precisa ter pelo menos um texto ou uma imagem."});
    };

    try {
      
        

        return res.status(200).json();
        
    } catch (error) {
        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};