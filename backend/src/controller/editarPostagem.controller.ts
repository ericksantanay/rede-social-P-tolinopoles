import { Request, Response } from "express";

interface RequestUserId extends Request {
    userId?: string
}

export function editarPostagemController(req: RequestUserId, res: Response) {
     
    const userId = req.userId;
    
    const idDaPostagem = req.params.id;
    
    const {} = req.body


};