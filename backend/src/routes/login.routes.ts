import { Router } from "express"
import {loginController} from "../controller/login.controller";

const router = Router();

router.post("/login", loginController);

export default router


// // Rota para mostrar o nome
// router.get('/login', async (req: Request, res: Response) => {
    
//     // Buscando Pelo Token
//     const { authorization } = req.headers

//     try {

//         if (!authorization) {
//             return  res.status(403).json({mensagem: "Nao Autorizado"})
//         }


//         // Tranformando a string em um array e tirando o bearer do token 
//         const token = authorization.split(' ')[1]

//         if (!token) {
//             res.status(404).json({mensagem: "Esse Token não existe"})   
//             return
//         }


//         // Verificando o Token
//         const { id } = jwt.verify(token, process.env.JWT_PASS ?? '') as JWTPayload


//         // Buscando o id
//         const user = await prisma.usuariosPatolinopoles.findUnique({
//             where:{ 
//                 id: id as any
//             }
//         }) 

//         // Verificando se o usuario é ele mesmo
//         if (!user) {
//             return  res.status(403).json({mensagem: "Token nao Autorizado"})
//         }

//         // Verificando se o role existe
//         if (!user.role) {
//             res.status(404).json({mensagem: "Role não existe"})
//         }

//         // Se existir ele manda uma resposta de que o token foi verificado
//         if (user) {
//             return res.status(200).json({mensagem: "Token verificado com sucesso",
//                 id: user.id,
//                 nome: user.nome,
//                 role: user.role
//             })
//         }

        
//     } catch (error) {
//         return res.status(500).json({mensagem: "Erro, token esta invalido"});
//     }

// }) 