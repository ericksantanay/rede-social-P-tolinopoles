import { Request, Response } from "express";
import {pesquisaService} from '../service/pesquisa.service';

export async function pesquisaController(req: Request, res: Response) {

   try {
      const pesquisa = req.query.pesquisa;
 
      if (typeof pesquisa !== "string" || !pesquisa.trim()) {
         return res.status(400).json({mensagem: "Informe uma pesquisa válida"});
      };

      const dadosDaBusca = await pesquisaService(pesquisa);

      return res.status(200).json({dadosDaBusca});

   } catch (error) {

      // TRATAMENTO DE ERROS 
      if (error instanceof Error && error.message === "USUARIO_NAO_ENCONTRADO") {
         return res.status(404).json({
            codigo: "USUARIO_NAO_ENCONTRADO",
            mensagem: "Usuario não encontrado"
         });
      };

      return res.status(500).json({mensagem: "Erro no servidor"});
   };

};