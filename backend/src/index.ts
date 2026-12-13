import express from "express"
import cors from "cors";
import "dotenv/config";


// Importando as minhas rotas
import cadastrarUser from "./routes/cadastrar";
import Login from "./routes/login";
import postagem from "./routes/postagem";
import biografia from "./routes/biografia";

// cria o server principal
const app = express()
app.use(express.json()) 
app.use(express.urlencoded({ extended: true})) 


// cors
app.use(cors()); 

// conectando as rotas no servidor
app.use(cadastrarUser);
app.use(Login);
app.use(postagem);
app.use(biografia);


const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
  console.log("Servidor rodando")
});